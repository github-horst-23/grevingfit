/* Edit a saved session without reusing or changing the active training draft. */
(() => {
  const text = value => value == null ? '' : String(value);
  const weightText = value => text(value).replace('.', ',');
  const dateIsValid = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(new Date(value + 'T12:00:00').getTime()) && localDateKey(new Date(value + 'T12:00:00')) === value;

  function editableSet(set, unit) {
    const initial = {weight: weightText(set.weight), reps: text(set.reps), time: text(durationInputValue(set.seconds, unit)), unit};
    return {...structuredClone(set), ...initial, initial, original: structuredClone(set)};
  }
  function editableExercise(exercise) {
    const unit = isCardioExercise(exercise.name) ? 'minutes' : 'seconds';
    return {original: structuredClone(exercise), name: exercise.name, note: exercise.note || '', status: exercise.status === 'skipped' ? 'skipped' : 'completed', planned: Math.max(Number(exercise.plannedSets) || 0, exercise.sets?.length || 0, 1), unit, sets: (exercise.sets || []).map(set => editableSet(set, unit))};
  }

  window.editHistorySession = function (id) {
    const entry = data.history.find(session => session.id === id);
    if (!entry) return;
    const owner = localDataOwner, original = structuredClone(entry), fingerprint = JSON.stringify(entry);
    const state = {name: entry.name, date: entry.date, duration: text(entry.durationMinutes), exercises: (entry.exercises || []).map(editableExercise)};
    const dialog = modal('<h2 id="historyEditTitle">Einheit bearbeiten</h2><p>Gespeicherte Sätze gelten als ausgeführt. Änderungen werden nach dem Speichern in allen Auswertungen berücksichtigt.</p><div id="historyEditBody"></div>');
    dialog.classList.add('history-edit-dialog');
    dialog.setAttribute('aria-labelledby', 'historyEditTitle');
    const body = $('#historyEditBody', dialog);
    let dirty = false;

    function setError(message, input) {
      const status = $('#historyEditStatus', dialog);
      if (status) status.textContent = message;
      if (input) {input.setCustomValidity(message); input.focus(); input.reportValidity();}
      return false;
    }
    function capture() {
      const form = $('#historyEditForm', dialog);
      if (!form) return;
      state.name = form.elements.sessionName.value;
      state.date = form.elements.sessionDate.value;
      state.duration = form.elements.duration.value;
      state.exercises.forEach((exercise, i) => {
        exercise.name = form.elements[`exerciseName-${i}`].value;
        exercise.note = form.elements[`exerciseNote-${i}`].value;
        exercise.planned = form.elements[`planned-${i}`].value;
        exercise.status = form.elements[`exerciseStatus-${i}`].value;
        exercise.sets.forEach((set, j) => {
          set.weight = form.elements[`weight-${i}-${j}`].value;
          set.reps = form.elements[`reps-${i}-${j}`].value;
          set.time = form.elements[`seconds-${i}-${j}`].value;
        });
      });
    }
    function setMarkup(exercise, i, set, j) {
      const unit = exercise.unit === 'minutes' ? 'Minuten' : 'Sekunden';
      return `<div class="history-edit-set-row"><input type="text" inputmode="decimal" name="weight-${i}-${j}" value="${esc(set.weight)}" placeholder="kg" aria-label="${esc(exercise.name)} Satz ${set.setNo || j + 1} Gewicht"><input type="number" inputmode="numeric" step="1" min="0" name="reps-${i}-${j}" value="${esc(set.reps)}" placeholder="Wdh." aria-label="${esc(exercise.name)} Satz ${set.setNo || j + 1} Wiederholungen"><input type="text" inputmode="${exercise.unit === 'minutes' ? 'decimal' : 'numeric'}" name="seconds-${i}-${j}" value="${esc(set.time)}" placeholder="${exercise.unit === 'minutes' ? 'Min.' : 'Sek.'}" aria-label="${esc(exercise.name)} Satz ${set.setNo || j + 1} Dauer in ${unit}"><button type="button" class="icon-action" data-history-remove-set="${i}:${j}" aria-label="Satz ${set.setNo || j + 1} aus ${esc(exercise.name)} entfernen">×</button></div>`;
    }
    function draw() {
      const top = dialog.scrollTop;
      const options = (data.catalog || []).slice().sort((a, b) => a.name.localeCompare(b.name, 'de')).map(item => `<option value="${esc(item.name)}">${esc(item.group || 'Sonstige')}</option>`).join('');
      body.innerHTML = `<form id="historyEditForm" novalidate data-dirty="${dirty}"><div class="field"><label for="historySessionName">Name der Einheit</label><input id="historySessionName" name="sessionName" required maxlength="120" value="${esc(state.name)}"></div><div class="form-grid history-edit-basics"><div class="field"><label for="historySessionDate">Datum</label><input id="historySessionDate" name="sessionDate" type="date" required value="${esc(state.date)}"></div><div class="field"><label for="historyDuration">Dauer in Minuten</label><input id="historyDuration" name="duration" type="number" inputmode="numeric" min="0" step="1" value="${esc(state.duration)}" placeholder="Optional"></div></div><datalist id="historyExerciseChoices">${options}</datalist><div class="history-edit-exercises">${state.exercises.map((exercise, i) => `<section class="history-edit-exercise"><div class="history-edit-exercise-head"><h3>Übung</h3><button type="button" class="button secondary small" data-history-remove-exercise="${i}" aria-label="${esc(exercise.name || 'Übung')} entfernen">Übung entfernen</button></div><div class="field"><label for="historyExerciseName-${i}">Übungsname</label><input id="historyExerciseName-${i}" name="exerciseName-${i}" data-history-name="${i}" list="historyExerciseChoices" required maxlength="120" value="${esc(exercise.name)}" placeholder="Katalogübung oder eigener Name"></div><div class="form-grid"><div class="field"><label for="historyExerciseStatus-${i}">Durchführung</label><select id="historyExerciseStatus-${i}" name="exerciseStatus-${i}" data-history-status="${i}"><option value="completed" ${exercise.status === 'completed' ? 'selected' : ''}>Durchgeführt</option><option value="skipped" ${exercise.status === 'skipped' ? 'selected' : ''}>Ausgelassen</option></select></div><div class="field"><label for="historyPlanned-${i}">Geplante Sätze</label><input id="historyPlanned-${i}" name="planned-${i}" type="number" inputmode="numeric" min="1" step="1" value="${esc(exercise.planned)}"></div></div><div class="field" data-history-unit-field="${i}" ${isCardioExercise(exercise.name) || exercise.unit === 'minutes' ? '' : 'hidden'}><label for="historyUnit-${i}">Zeiteinheit</label><select id="historyUnit-${i}" data-history-unit="${i}"><option value="seconds" ${exercise.unit === 'seconds' ? 'selected' : ''}>Sekunden</option><option value="minutes" ${exercise.unit === 'minutes' ? 'selected' : ''}>Minuten</option></select></div><fieldset class="history-edit-set-fields" ${exercise.status === 'skipped' ? 'disabled hidden' : ''}><legend class="sr-only">Ausgeführte Sätze für ${esc(exercise.name)}</legend><div class="history-edit-set-head" aria-hidden="true"><span>kg</span><span>Wdh.</span><span>${exercise.unit === 'minutes' ? 'Min.' : 'Sek.'}</span><span></span></div>${exercise.sets.map((set, j) => setMarkup(exercise, i, set, j)).join('')}<button type="button" class="button ghost small" data-history-add-set="${i}">+ Satz hinzufügen</button></fieldset><div class="field"><label for="historyNote-${i}">Notiz zur Übung</label><textarea id="historyNote-${i}" name="exerciseNote-${i}" rows="2">${esc(exercise.note)}</textarea></div></section>`).join('')}</div><button type="button" class="button secondary" data-history-add-exercise>+ Übung hinzufügen</button><p class="history-edit-status tiny muted" id="historyEditStatus" role="alert"></p><div class="modal-actions history-edit-actions"><button type="button" class="button secondary" data-history-cancel>Abbrechen</button><button type="submit" class="button">Änderungen speichern</button></div></form>`;
      labelFormFields(body);
      dialog.scrollTop = top;
    }

    function committedSet(exercise, set, i, j, form) {
      const weight = set.weight.trim(), reps = set.reps, time = set.time.trim(), initial = set.initial;
      const changed = !initial || weight !== initial.weight || reps !== initial.reps || time !== initial.time || exercise.unit !== initial.unit;
      if (changed) {
        if (weight && (!initial || weight !== initial.weight) && !/^\d+(,\d{1,2})?$/.test(weight)) return setError('Gewicht bitte mit Komma eingeben, z. B. 12,5.', form.elements[`weight-${i}-${j}`]);
        if (reps && (!initial || reps !== initial.reps) && !/^\d+$/.test(reps)) return setError('Wiederholungen bitte als ganze Zahl ab 0 eingeben.', form.elements[`reps-${i}-${j}`]);
        if (time && (!initial || time !== initial.time || exercise.unit !== initial.unit)) {
          const valid = exercise.unit === 'minutes' ? /^\d+(?:[,.]\d{1,6})?$/.test(time) : /^\d+$/.test(time);
          if (!valid) return setError(exercise.unit === 'minutes' ? 'Minuten bitte als Zahl ab 0 eingeben, z. B. 12,5.' : 'Sekunden bitte als ganze Zahl ab 0 eingeben.', form.elements[`seconds-${i}-${j}`]);
        }
        if (reps && time) return setError('Pro Satz entweder Wiederholungen oder eine Dauer eintragen.', form.elements[`reps-${i}-${j}`]);
        if (!weight && !reps && !time) return setError('Trage mindestens einen Satzwert ein oder entferne den leeren Satz.', form.elements[`weight-${i}-${j}`]);
      }
      if (!changed && set.original) return structuredClone(set.original);
      const originalSet = set.original || {};
      const saved = {...originalSet, setNo: set.setNo || j + 1, weight: initial && weight === initial.weight ? originalSet.weight ?? '' : weight ? Number(weight.replace(',', '.')) : '', reps: initial && reps === initial.reps ? originalSet.reps ?? '' : reps, seconds: initial && time === initial.time && exercise.unit === initial.unit ? originalSet.seconds ?? '' : durationSeconds(time, exercise.unit), completed: true};
      if (!['weight', 'reps', 'seconds'].every(key => saved[key] === '' || saved[key] == null || Number.isFinite(Number(saved[key])) && Number(saved[key]) >= 0)) return setError('Die Satzwerte müssen gültige Zahlen ab 0 sein.');
      return saved;
    }

    body.addEventListener('beforeinput', event => {
      if (event.target.name?.startsWith('weight-') && event.data === '.') event.preventDefault();
    });
    body.addEventListener('input', event => {
      dirty = true;
      event.target.setCustomValidity?.('');
      const form = $('#historyEditForm', body);
      if (form) form.dataset.dirty = 'true';
      const target = event.target;
      if (target.value && target.name?.startsWith('reps-')) form.elements[target.name.replace('reps-', 'seconds-')].value = '';
      if (target.value && target.name?.startsWith('seconds-')) form.elements[target.name.replace('seconds-', 'reps-')].value = '';
    });
    body.addEventListener('change', event => {
      const target = event.target;
      if (target.matches('[data-history-unit]')) {
        const index = +target.dataset.historyUnit, exercise = state.exercises[index], nextUnit = target.value;
        capture();
        for (let j = 0; j < exercise.sets.length; j++) {
          const time = exercise.sets[j].time;
          if (time && !(exercise.unit === 'minutes' ? /^\d+(?:[,.]\d{1,6})?$/.test(time) : /^\d+$/.test(time))) {
            target.value = exercise.unit;
            setError('Bitte zuerst die ungültige Dauer korrigieren.', $('#historyEditForm', body).elements[`seconds-${index}-${j}`]);
            return;
          }
        }
        exercise.sets.forEach(set => {set.time = text(durationInputValue(durationSeconds(set.time, exercise.unit), nextUnit));});
        exercise.unit = nextUnit;
        dirty = true; draw();
      } else if (target.matches('[data-history-name]')) {
        capture(); dirty = true;
        const index = +target.dataset.historyName;
        const field = $(`[data-history-unit-field="${index}"]`, body);
        field.hidden = !isCardioExercise(state.exercises[index].name) && state.exercises[index].unit !== 'minutes';
      } else if (target.matches('[data-history-status]')) {
        capture(); dirty = true; draw();
      }
    });
    body.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-history-cancel')) {dialog.close(); return;}
      if (!button.matches('[data-history-add-exercise],[data-history-remove-exercise],[data-history-add-set],[data-history-remove-set]')) return;
      capture(); dirty = true;
      let focusName;
      if (button.hasAttribute('data-history-add-exercise')) {
        state.exercises.push({name: '', note: '', status: 'completed', planned: 1, unit: 'seconds', sets: [], original: {}});
        focusName = `exerciseName-${state.exercises.length - 1}`;
      } else if (button.hasAttribute('data-history-remove-exercise')) state.exercises.splice(+button.dataset.historyRemoveExercise, 1);
      else if (button.hasAttribute('data-history-add-set')) {
        const i = +button.dataset.historyAddSet, exercise = state.exercises[i];
        const setNo = Math.max(0, ...exercise.sets.map((set, index) => Number(set.setNo) || index + 1)) + 1;
        exercise.sets.push({setNo, weight: '', reps: '', time: ''});
        exercise.planned = Math.max(Number(exercise.planned) || 1, exercise.sets.length);
        focusName = `weight-${i}-${exercise.sets.length - 1}`;
      } else {
        const [i, j] = button.dataset.historyRemoveSet.split(':').map(Number);
        state.exercises[i].sets.splice(j, 1);
      }
      draw();
      if (focusName) $('#historyEditForm', body).elements[focusName]?.focus();
    });
    body.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.target;
      capture();
      if (owner !== localDataOwner) return setError('Das Profil hat sich geändert. Bitte die Einheit im gewünschten Profil erneut öffnen.');
      const index = data.history.findIndex(session => session.id === id);
      if (index < 0 || JSON.stringify(data.history[index]) !== fingerprint) return setError('Diese Einheit wurde inzwischen geändert oder entfernt. Bitte schließen und erneut öffnen.');
      if (!state.name.trim()) return setError('Bitte einen Namen für die Einheit eingeben.', form.elements.sessionName);
      if (!dateIsValid(state.date)) return setError('Bitte ein gültiges Datum eingeben.', form.elements.sessionDate);
      if (state.duration !== '' && (!/^\d+$/.test(state.duration) || !Number.isSafeInteger(Number(state.duration)))) return setError('Dauer bitte als ganze Minuten ab 0 eingeben.', form.elements.duration);
      const exercises = [];
      for (let i = 0; i < state.exercises.length; i++) {
        const exercise = state.exercises[i];
        if (!exercise.name.trim()) return setError('Bitte den Übungsnamen eingeben.', form.elements[`exerciseName-${i}`]);
        if (!/^\d+$/.test(text(exercise.planned)) || Number(exercise.planned) < 1 || !Number.isSafeInteger(Number(exercise.planned))) return setError('Die geplante Satzanzahl muss eine ganze Zahl ab 1 sein.', form.elements[`planned-${i}`]);
        const sets = [];
        if (exercise.status !== 'skipped') for (let j = 0; j < exercise.sets.length; j++) {
          const saved = committedSet(exercise, exercise.sets[j], i, j, form);
          if (saved === false) return;
          sets.push(saved);
        }
        const plannedSets = Math.max(Number(exercise.planned), sets.length);
        const before = exercise.original;
        const sameExecution = before.name && exercise.status === (before.status === 'skipped' ? 'skipped' : 'completed') && Number(exercise.planned) === Math.max(Number(before.plannedSets) || 0, before.sets?.length || 0, 1) && JSON.stringify(sets) === JSON.stringify(before.sets || []);
        const recorded = {...before, name: exercise.name.trim(), note: exercise.note, sets};
        if (!sameExecution) Object.assign(recorded, {status: exercise.status, plannedSets, completion: exercise.status === 'skipped' ? 'skipped' : sets.length < plannedSets ? 'partial' : 'full'});
        exercises.push(recorded);
      }
      const updated = {...original, name: state.name.trim(), date: state.date, exercises};
      if (state.duration === '') delete updated.durationMinutes;
      else updated.durationMinutes = Number(state.duration);
      if (!isValidFitnessData({catalog: [], plan: [], history: [updated]})) return setError('Die Einheit enthält ungültige Daten. Bitte Eingaben prüfen.');
      data.history[index] = updated;
      save(); dialog.close(); render();
      const savedFingerprint = JSON.stringify(updated);
      offerUndo('Einheit aktualisiert.', () => {
        const currentIndex = data.history.findIndex(session => session.id === id);
        if (owner !== localDataOwner || currentIndex < 0 || JSON.stringify(data.history[currentIndex]) !== savedFingerprint) return;
        data.history[currentIndex] = structuredClone(original); save(); render();
      });
    });
    draw();
  };
})();
