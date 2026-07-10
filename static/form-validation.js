document.addEventListener('DOMContentLoaded', () => {
    const today = new Date().toISOString().slice(0, 10);

    document.querySelectorAll('input[type="date"][data-min-today]').forEach((input) => {
        input.min = today;
    });

    document.querySelectorAll('form').forEach((form) => {
        const registrationRole = form.querySelector('[data-registration-role]');
        const trekkerFields = form.querySelectorAll('.trekker-field');
        const staffFields = form.querySelectorAll('.staff-field');
        const startDate = form.querySelector('input[name="start_date"]');
        const endDate = form.querySelector('input[name="end_date"]');
        const totalSlots = form.querySelector('input[name="total_slots"]');
        const availableSlots = form.querySelector('input[name="available_slots"]');

        const setFieldGroupState = (fields, enabled) => {
            fields.forEach((wrapper) => {
                wrapper.classList.toggle('d-none', !enabled);
                wrapper.querySelectorAll('input, select, textarea').forEach((field) => {
                    field.disabled = !enabled;
                    if (field.dataset.requiredForRole === undefined) {
                        field.dataset.requiredForRole = field.required ? 'true' : 'false';
                    }
                    field.required = enabled && field.dataset.requiredForRole === 'true';
                });
            });
        };

        const updateRegistrationFields = () => {
            if (!registrationRole) return;
            const isStaff = registrationRole.value === 'staff';
            setFieldGroupState(trekkerFields, !isStaff);
            setFieldGroupState(staffFields, isStaff);
        };

        const validateDates = () => {
            if (!startDate || !endDate) return;
            endDate.min = startDate.value || endDate.min;
            const invalid = startDate.value && endDate.value && endDate.value < startDate.value;
            endDate.setCustomValidity(invalid ? 'End date cannot be earlier than start date.' : '');
        };

        const validateSlots = () => {
            if (!totalSlots || !availableSlots) return;
            const total = Number(totalSlots.value);
            const available = Number(availableSlots.value);
            const invalid = totalSlots.value && availableSlots.value && available > total;
            availableSlots.setCustomValidity(invalid ? 'Available slots cannot exceed total slots.' : '');
        };

        startDate?.addEventListener('change', validateDates);
        endDate?.addEventListener('change', validateDates);
        totalSlots?.addEventListener('input', validateSlots);
        availableSlots?.addEventListener('input', validateSlots);
        registrationRole?.addEventListener('change', updateRegistrationFields);
        updateRegistrationFields();
        validateDates();
        validateSlots();
    });
});
