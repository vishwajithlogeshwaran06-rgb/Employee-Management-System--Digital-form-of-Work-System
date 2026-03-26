document.addEventListener('DOMContentLoaded', function() {
    const employeeTypeSelect = document.getElementById('employeeType');
    const educationSelect = document.getElementById('educationLevel');
    const jobRoleSelect = document.getElementById('jobRole');
    const mandatoryDiv = document.getElementById('mandatoryDocuments');
    const optionalDiv = document.getElementById('optionalDocuments');
    const form = document.getElementById('documentForm');
    const statusDiv = document.getElementById('status');

    const documents = {
        'full-time': {
            mandatory: ['Aadhar Card', 'ID', 'Resume'],
            optional: ['Degree Certificate', 'Certification']
        },
        'part-time': {
            mandatory: ['Aadhar Card', 'ID'],
            optional: ['Resume', 'Reference Letter']
        },
        'contractor': {
            mandatory: ['Aadhar Card', 'ID', 'Contract Agreement'],
            optional: ['Resume', 'Insurance Certificate']
        },
        'intern': {
            mandatory: ['Aadhar Card', 'ID', 'Student ID'],
            optional: ['Resume', 'Recommendation Letter']
        },
        'manager': {
            mandatory: ['Aadhar Card', 'ID', 'Resume', 'Experience Certificate'],
            optional: ['Degree Certificate', 'Leadership Certification']
        },
        'consultant': {
            mandatory: ['Aadhar Card', 'ID', 'Portfolio'],
            optional: ['Resume', 'Client References']
        },
        'temporary': {
            mandatory: ['Aadhar Card', 'ID'],
            optional: ['Resume', 'Work Permit']
        }
    };

    // Add event listeners to all selects
    [employeeTypeSelect, educationSelect, jobRoleSelect].forEach(select => {
        select.addEventListener('change', updateDocumentsDisplay);
    });

    function updateDocumentsDisplay() {
        const type = employeeTypeSelect.value;
        const education = educationSelect.value;
        const role = jobRoleSelect.value;

        if (type && education && role) {
            updateDocuments(type, education, role);
        } else {
            mandatoryDiv.innerHTML = '<h2>Mandatory Documents</h2>';
            optionalDiv.innerHTML = '<h2>Optional Documents</h2>';
        }
    }

    let currentMandDocs = [];
    let currentOptDocs = [];

    function updateDocuments(type, education, role) {
        currentMandDocs = [...documents[type].mandatory];
        currentOptDocs = [...documents[type].optional];

        // Add Driving License if role is driver
        if (role === 'driver') {
            currentMandDocs.push('Driving License');
        }

        // Remove Degree Certificate if education is low
        if (education === 'uneducated' || education === '10th') {
            currentOptDocs = currentOptDocs.filter(doc => doc !== 'Degree Certificate');
        }

        mandatoryDiv.innerHTML = '<h2>Mandatory Documents</h2>';
        currentMandDocs.forEach(doc => {
            addDocumentInput(mandatoryDiv, doc, true);
        });

        optionalDiv.innerHTML = '<h2>Optional Documents</h2>';
        currentOptDocs.forEach(doc => {
            addDocumentInput(optionalDiv, doc, false);
        });
    }

    function addDocumentInput(container, docName, isMandatory) {
        const div = document.createElement('div');
        div.className = 'document-group';

        const label = document.createElement('label');
        label.textContent = `${docName}${isMandatory ? ' *' : ''}:`;
        label.htmlFor = `${docName.replace(/\s+/g, '')}Input`;

        const icon = getDocumentIcon(docName);
        label.innerHTML = `${icon} ${docName}${isMandatory ? ' *' : ''}:`;

        const input = document.createElement('input');
        input.type = 'file';
        input.id = `${docName.replace(/\s+/g, '')}Input`;
        input.name = docName;
        input.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
        input.required = isMandatory;

        const preview = document.createElement('div');
        preview.className = 'preview';

        input.addEventListener('change', function() {
            if (this.files.length > 0) {
                const file = this.files[0];
                if (validateFile(file)) {
                    preview.textContent = `✅ Selected: ${file.name}`;
                } else {
                    preview.textContent = '❌ Invalid file. Please select a valid document.';
                    this.value = '';
                }
            } else {
                preview.textContent = '';
            }
        });

        div.appendChild(label);
        div.appendChild(input);
        div.appendChild(preview);
        container.appendChild(div);
    }

    function getDocumentIcon(docName) {
        const icons = {
            'Aadhar Card': '🆔',
            'ID': '🆔',
            'Resume': '📋',
            'Degree Certificate': '🎓',
            'Certification': '🏆',
            'Reference Letter': '📝',
            'Contract Agreement': '📄',
            'Insurance Certificate': '🛡️',
            'Student ID': '🎓',
            'Recommendation Letter': '📜',
            'Experience Certificate': '💼',
            'Leadership Certification': '👑',
            'Portfolio': '📁',
            'Client References': '👥',
            'Work Permit': '🛂',
            'Driving License': '🚗'
        };
        return icons[docName] || '📄';
    }

    function validateFile(file) {
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'];
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!allowedTypes.includes(file.type)) {
            return false;
        }
        if (file.size > maxSize) {
            return false;
        }
        return true;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const type = employeeTypeSelect.value;
        const education = educationSelect.value;
        const role = jobRoleSelect.value;
        if (!type || !education || !role) {
            statusDiv.className = 'error';
            statusDiv.textContent = 'Please select all required fields.';
            return;
        }

        const documentStatus = {};
        let allMandatory = true;

        // Check mandatory
        currentMandDocs.forEach(doc => {
            const input = document.getElementById(`${doc.replace(/\s+/g, '')}Input`);
            documentStatus[doc] = input.files.length > 0;
            if (!documentStatus[doc]) allMandatory = false;
        });

        // Check optional
        currentOptDocs.forEach(doc => {
            const input = document.getElementById(`${doc.replace(/\s+/g, '')}Input`);
            documentStatus[doc] = input.files.length > 0;
        });

        if (!allMandatory) {
            statusDiv.className = 'error';
            statusDiv.textContent = 'Please upload all mandatory documents.';
            return;
        }

        // Store in localStorage
        const data = {
            employeeType: type,
            educationLevel: education,
            jobRole: role,
            documents: documentStatus,
            submittedAt: new Date().toISOString()
        };
        localStorage.setItem('employeeDocuments', JSON.stringify(data));

        statusDiv.className = 'success';
        statusDiv.textContent = 'Documents submitted successfully! (Stored in localStorage for demo)';
        statusDiv.style.color = 'green';
    });
});