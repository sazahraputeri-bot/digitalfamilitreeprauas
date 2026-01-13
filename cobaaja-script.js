// Data storage
class FamilyTree {
    constructor() {
        this.members = [];
        this.relationships = [];
        this.selectedMemberId = null;
        this.nextId = 1;
        this.generations = 0;
        
        // Initialize
        this.init();
    }
    
    init() {
        this.initializeEventListeners();
        this.updateStats();
        this.renderTree();
    }
    
    initializeEventListeners() {
        // Start buttons
        document.getElementById('startNewTree').addEventListener('click', () => {
            if (confirm('Start new tree? This will remove all current members.')) {
                this.resetTree();
            }
        });
        
        document.getElementById('completeExample').addEventListener('click', () => {
            this.loadExampleTree();
        });
        
        // Add member options
        document.querySelectorAll('.member-option').forEach(option => {
            option.addEventListener('click', () => {
                const type = option.getAttribute('data-type');
                this.showAddMemberModal(type);
            });
        });
        
        // Control buttons
        document.getElementById('deleteSelected').addEventListener('click', () => {
            if (this.selectedMemberId) {
                if (confirm('Delete selected member?')) {
                    this.deleteMember(this.selectedMemberId);
                }
            } else {
                alert('Please select a member first');
            }
        });
        
        document.getElementById('deleteAll').addEventListener('click', () => {
            if (confirm('Are you sure you want to delete all members?')) {
                this.resetTree();
            }
        });
        
        document.getElementById('resetView').addEventListener('click', () => {
            this.renderTree();
            alert('View reset to default');
        });
        
        document.getElementById('exportData').addEventListener('click', () => {
            this.exportData();
        });
        
        // Tree start options
        document.getElementById('optionNewTree').addEventListener('click', () => {
            if (confirm('Start new tree? This will remove all current members.')) {
                this.resetTree();
            }
        });
        
        document.getElementById('optionExample').addEventListener('click', () => {
            this.loadExampleTree();
        });
        
        // Modal buttons
        document.getElementById('modalCancel').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.getElementById('modalAdd').addEventListener('click', () => {
            this.addMember();
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', (event) => {
            if (event.target === document.getElementById('addMemberModal')) {
                this.closeModal();
            }
        });
    }
    
    // Modal functions
    currentMemberType = '';
    
    showAddMemberModal(type) {
        const modal = document.getElementById('addMemberModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalSubtitle = document.getElementById('modalSubtitle');
        const relationshipOptions = document.getElementById('relationshipOptions');
        
        this.currentMemberType = type;
        
        // Set modal title
        const typeLabels = {
            'yourself': 'Diri Sendiri',
            'parent': 'Orang Tua',
            'spouse': 'Pasangan',
            'sibling': 'Saudara',
            'child': 'Anak',
            'other': 'Kerabat Lain'
        };
        
        modalTitle.textContent = `Tambah ${typeLabels[type]}`;
        modalSubtitle.textContent = `Tambahkan ${typeLabels[type].toLowerCase()} baru ke pohon keluarga Anda`;
        
        // Generate options based on type
        let optionsHTML = '';
        
        switch(type) {
            case 'yourself':
                optionsHTML = '<p>Tidak ada opsi khusus untuk Diri Sendiri</p>';
                break;
                
            case 'parent':
                optionsHTML = `
                    <div class="form-group">
                        <label>Jenis Orang Tua:</label>
                        <div class="radio-group">
                            <div class="radio-option">
                                <input type="radio" id="father" name="parentType" value="father" required>
                                <label for="father">Ayah Kandung</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="stepFather" name="parentType" value="stepFather" required>
                                <label for="stepFather">Ayah Tiri</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="mother" name="parentType" value="mother" required>
                                <label for="mother">Ibu Kandung</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="stepMother" name="parentType" value="stepMother" required>
                                <label for="stepMother">Ibu Tiri</label>
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Orang Tua dari:</label>
                        <select id="parentOf" class="form-control" required>
                            <option value="">Pilih orang</option>
                            ${this.members.map(member => 
                                `<option value="${member.id}">${member.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                `;
                break;
                
            case 'spouse':
                optionsHTML = `
                    <div class="form-group">
                        <label>Pasangan dari:</label>
                        <select id="spouseOf" class="form-control" required>
                            <option value="">Pilih orang</option>
                            ${this.members.map(member => 
                                `<option value="${member.id}">${member.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Jenis Pasangan:</label>
                        <div class="radio-group">
                            <div class="radio-option">
                                <input type="radio" id="husband" name="spouseType" value="husband" required>
                                <label for="husband">Suami</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="wife" name="spouseType" value="wife" required>
                                <label for="wife">Istri</label>
                            </div>
                        </div>
                    </div>
                `;
                break;
                
            case 'sibling':
                optionsHTML = `
                    <div class="form-group">
                        <label>Jenis Saudara:</label>
                        <div class="radio-group">
                            <div class="radio-option">
                                <input type="radio" id="olderBrother" name="siblingType" value="olderBrother" required>
                                <label for="olderBrother">Kakak Laki-laki</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="youngerBrother" name="siblingType" value="youngerBrother" required>
                                <label for="youngerBrother">Adik Laki-laki</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="olderSister" name="siblingType" value="olderSister" required>
                                <label for="olderSister">Kakak Perempuan</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="youngerSister" name="siblingType" value="youngerSister" required>
                                <label for="youngerSister">Adik Perempuan</label>
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Saudara dari:</label>
                        <select id="siblingOf" class="form-control" required>
                            <option value="">Pilih orang</option>
                            ${this.members.map(member => 
                                `<option value="${member.id}">${member.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                `;
                break;
                
            case 'child':
                optionsHTML = `
                    <div class="form-group">
                        <label>Anak dari:</label>
                        <select id="childOf" class="form-control" required>
                            <option value="">Pilih orang tua</option>
                            ${this.members.map(member => 
                                `<option value="${member.id}">${member.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Jenis Anak:</label>
                        <div class="radio-group">
                            <div class="radio-option">
                                <input type="radio" id="biologicalSon" name="childType" value="biologicalSon" required>
                                <label for="biologicalSon">Anak Laki-laki (Kandung)</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="biologicalDaughter" name="childType" value="biologicalDaughter" required>
                                <label for="biologicalDaughter">Anak Perempuan (Kandung)</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="adoptedSon" name="childType" value="adoptedSon" required>
                                <label for="adoptedSon">Anak Laki-laki (Angkat)</label>
                            </div>
                            <div class="radio-option">
                                <input type="radio" id="adoptedDaughter" name="childType" value="adoptedDaughter" required>
                                <label for="adoptedDaughter">Anak Perempuan (Angkat)</label>
                            </div>
                        </div>
                    </div>
                `;
                break;
                
            case 'other':
                optionsHTML = `
                    <div class="form-group">
                        <label for="otherRelationship">Keterangan Hubungan</label>
                        <input type="text" id="otherRelationship" class="form-control" placeholder="Contoh: Paman, Bibi, Sepupu, dll." required>
                    </div>
                    <div class="form-group">
                        <label>Hubungan dengan:</label>
                        <select id="relatedTo" class="form-control" required>
                            <option value="">Pilih orang</option>
                            ${this.members.map(member => 
                                `<option value="${member.id}">${member.name}</option>`
                            ).join('')}
                        </select>
                    </div>
                `;
                break;
        }
        
        relationshipOptions.innerHTML = optionsHTML;
        modal.style.display = 'flex';
        document.getElementById('memberName').value = '';
        document.getElementById('memberGender').value = '';
    }
    
    closeModal() {
        document.getElementById('addMemberModal').style.display = 'none';
        document.getElementById('relationshipOptions').innerHTML = '<p>Please select a member type</p>';
    }
    
    addMember() {
        const name = document.getElementById('memberName').value.trim();
        const gender = document.getElementById('memberGender').value;
        
        if (!name) {
            alert('Silakan masukkan nama');
            return;
        }
        
        if (!gender) {
            alert('Silakan pilih gender');
            return;
        }
        
        // Validate required selections
        let isValid = true;
        let errorMessage = '';
        let relationship = '';
        let relatedTo = null;
        let parentTypeValue = '';
        let spouseTypeValue = '';
        let siblingTypeValue = '';
        let childTypeValue = '';
        
        switch(this.currentMemberType) {
            case 'parent':
                const parentType = document.querySelector('input[name="parentType"]:checked');
                const parentOf = document.getElementById('parentOf').value;
                if (!parentType) {
                    isValid = false;
                    errorMessage = 'Silakan pilih jenis orang tua';
                } else if (!parentOf) {
                    isValid = false;
                    errorMessage = 'Silakan pilih "Orang Tua dari"';
                } else {
                    const parentMap = {
                        'father': 'Ayah Kandung',
                        'stepFather': 'Ayah Tiri',
                        'mother': 'Ibu Kandung',
                        'stepMother': 'Ibu Tiri'
                    };
                    relationship = parentMap[parentType.value];
                    parentTypeValue = parentType.value;
                    relatedTo = parseInt(parentOf);
                }
                break;
                
            case 'spouse':
                const spouseOf = document.getElementById('spouseOf').value;
                const spouseType = document.querySelector('input[name="spouseType"]:checked');
                if (!spouseOf) {
                    isValid = false;
                    errorMessage = 'Silakan pilih "Pasangan dari"';
                } else if (!spouseType) {
                    isValid = false;
                    errorMessage = 'Silakan pilih jenis pasangan';
                } else {
                    const spouseMap = {
                        'husband': 'Suami',
                        'wife': 'Istri'
                    };
                    const spouseOfMember = this.members.find(m => m.id === parseInt(spouseOf));
                    relationship = `${spouseMap[spouseType.value]} dari ${spouseOfMember ? spouseOfMember.name : ''}`;
                    spouseTypeValue = spouseType.value;
                    relatedTo = parseInt(spouseOf);
                }
                break;
                
            case 'sibling':
                const siblingType = document.querySelector('input[name="siblingType"]:checked');
                const siblingOf = document.getElementById('siblingOf').value;
                if (!siblingType) {
                    isValid = false;
                    errorMessage = 'Silakan pilih jenis saudara';
                } else if (!siblingOf) {
                    isValid = false;
                    errorMessage = 'Silakan pilih "Saudara dari"';
                } else {
                    const siblingMap = {
                        'olderBrother': 'Kakak Laki-laki',
                        'youngerBrother': 'Adik Laki-laki',
                        'olderSister': 'Kakak Perempuan',
                        'youngerSister': 'Adik Perempuan'
                    };
                    relationship = siblingMap[siblingType.value];
                    siblingTypeValue = siblingType.value;
                    relatedTo = parseInt(siblingOf);
                    
                    // PERBAIKAN PENTING: Otomatis hubungkan sibling ke orang tua yang sama
                    const mainPerson = this.members.find(m => m.id === relatedTo);
                    if (mainPerson) {
                        // Cari semua orang tua dari main person
                        const parentRelations = this.relationships.filter(r => 
                            r.to === mainPerson.id && ['father', 'mother', 'parent'].includes(r.type)
                        );
                        
                        // Untuk setiap orang tua, buat hubungan yang sama dengan sibling baru
                        parentRelations.forEach(parentRel => {
                            this.relationships.push({
                                from: parentRel.from,
                                to: this.nextId, // ID sibling baru yang akan dibuat
                                type: parentRel.type
                            });
                        });
                    }
                }
                break;
                
            case 'child':
                const childType = document.querySelector('input[name="childType"]:checked');
                const childOf = document.getElementById('childOf').value;
                if (!childType) {
                    isValid = false;
                    errorMessage = 'Silakan pilih jenis anak';
                } else if (!childOf) {
                    isValid = false;
                    errorMessage = 'Silakan pilih "Anak dari"';
                } else {
                    const childMap = {
                        'biologicalSon': 'Anak Laki-laki (Kandung)',
                        'biologicalDaughter': 'Anak Perempuan (Kandung)',
                        'adoptedSon': 'Anak Laki-laki (Angkat)',
                        'adoptedDaughter': 'Anak Perempuan (Angkat)'
                    };
                    relationship = childMap[childType.value];
                    childTypeValue = childType.value;
                    relatedTo = parseInt(childOf);
                }
                break;
                
            case 'other':
                const otherRel = document.getElementById('otherRelationship').value;
                const relatedToInput = document.getElementById('relatedTo').value;
                if (!otherRel) {
                    isValid = false;
                    errorMessage = 'Silakan masukkan keterangan hubungan';
                } else if (!relatedToInput) {
                    isValid = false;
                    errorMessage = 'Silakan pilih "Hubungan dengan"';
                } else {
                    relationship = otherRel;
                    relatedTo = parseInt(relatedToInput);
                }
                break;
                
            case 'yourself':
                relationship = 'Diri Sendiri';
                break;
        }
        
        if (!isValid) {
            alert(errorMessage);
            return;
        }
        
        // Create new member
        const newMember = {
            id: this.nextId++,
            name: name,
            gender: gender,
            relationship: relationship,
            type: this.currentMemberType,
            generation: this.currentMemberType === 'yourself' ? 0 : 
                       this.currentMemberType === 'parent' ? -1 :
                       this.currentMemberType === 'child' ? 1 : 0
        };
        
        // Add to members list
        this.members.push(newMember);
        
        // Add relationship if applicable
        if (relatedTo) {
            let relationshipType = this.currentMemberType;
            
            // Set specific relationship types
            if (this.currentMemberType === 'parent') {
                relationshipType = parentTypeValue;
            } else if (this.currentMemberType === 'spouse') {
                relationshipType = spouseTypeValue;
            } else if (this.currentMemberType === 'sibling') {
                relationshipType = siblingTypeValue;
            } else if (this.currentMemberType === 'child') {
                relationshipType = childTypeValue;
            }
            
            // Add the main relationship
            this.relationships.push({
                from: relatedTo,
                to: newMember.id,
                type: relationshipType
            });
            
            // Untuk sibling, juga tambahkan hubungan sebaliknya
            if (this.currentMemberType === 'sibling') {
                this.relationships.push({
                    from: newMember.id,
                    to: relatedTo,
                    type: siblingTypeValue === 'olderBrother' ? 'youngerBrother' : 
                          siblingTypeValue === 'youngerBrother' ? 'olderBrother' :
                          siblingTypeValue === 'olderSister' ? 'youngerSister' : 'olderSister'
                });
            }
        }
        
        // Update display
        this.updateStats();
        this.renderTree();
        this.closeModal();
        
        alert(`${name} ditambahkan sebagai ${relationship}`);
    }
    
    // PERBAIKAN BESAR: Render tree dengan struktur yang benar
    renderTree() {
        const treeVisualization = document.getElementById('treeVisualization');
        const treePlaceholder = document.getElementById('treePlaceholder');
        
        if (this.members.length === 0) {
            treeVisualization.style.display = 'none';
            treePlaceholder.style.display = 'flex';
            return;
        }
        
        treeVisualization.style.display = 'block';
        treePlaceholder.style.display = 'none';
        
        // Clear previous tree
        treeVisualization.innerHTML = `
            <div class="tree-container">
                <svg class="tree-lines" id="treeLines"></svg>
                <div class="tree-nodes" id="treeNodes"></div>
            </div>
        `;
        
        // Cari diri sendiri (main person)
        const mainPerson = this.members.find(m => m.type === 'yourself') || this.members[0];
        if (!mainPerson) return;
        
        // Cari orang tua
        const parents = this.getParents(mainPerson);
        
        // Cari sibling (kakak/adik)
        const siblings = this.getSiblings(mainPerson);
        
        // Cari pasangan
        const spouse = this.getSpouse(mainPerson);
        
        // Cari anak-anak
        const children = this.getChildren(mainPerson);
        
        // Render struktur dengan benar
        this.renderFamilyStructure(mainPerson, parents, siblings, spouse, children);
    }
    
    // Helper functions untuk mendapatkan hubungan
    getParents(mainPerson) {
        const parentRelations = this.relationships.filter(r => 
            r.to === mainPerson.id && ['father', 'mother', 'parent'].includes(r.type)
        );
        
        return parentRelations.map(rel => this.members.find(m => m.id === rel.from)).filter(p => p);
    }
    
    getSiblings(mainPerson) {
        const siblings = [];
        
        // Cari melalui hubungan orang tua yang sama
        const parents = this.getParents(mainPerson);
        
        parents.forEach(parent => {
            // Dapatkan semua anak dari orang tua ini
            const parentChildren = this.relationships.filter(r => 
                r.from === parent.id && ['father', 'mother', 'parent'].includes(r.type)
            ).map(r => this.members.find(m => m.id === r.to)).filter(c => c);
            
            parentChildren.forEach(child => {
                // Jika bukan diri sendiri dan belum ada di daftar
                if (child.id !== mainPerson.id && !siblings.find(s => s.id === child.id)) {
                    siblings.push(child);
                }
            });
        });
        
        return siblings;
    }
    
    getSpouse(mainPerson) {
        const spouseRelation = this.relationships.find(r => 
            (r.from === mainPerson.id || r.to === mainPerson.id) && ['husband', 'wife', 'spouse'].includes(r.type)
        );
        
        if (!spouseRelation) return null;
        
        const spouseId = spouseRelation.from === mainPerson.id ? spouseRelation.to : spouseRelation.from;
        return this.members.find(m => m.id === spouseId);
    }
    
    getChildren(mainPerson) {
        const childRelations = this.relationships.filter(r => 
            r.from === mainPerson.id && ['biologicalSon', 'biologicalDaughter', 'adoptedSon', 'adoptedDaughter', 'child'].includes(r.type)
        );
        
        return childRelations.map(rel => this.members.find(m => m.id === rel.to)).filter(c => c);
    }
    
    // Render struktur keluarga dengan layout yang benar
    renderFamilyStructure(mainPerson, parents, siblings, spouse, children) {
        const treeNodes = document.getElementById('treeNodes');
        
        let treeHTML = '';
        
        // Level 1: Orang Tua (jika ada)
        if (parents.length > 0) {
            const father = parents.find(p => p.gender === 'male');
            const mother = parents.find(p => p.gender === 'female');
            
            treeHTML += `
                <div class="parents-level">
                    ${father ? this.renderNode(father) : '<div class="empty-node"></div>'}
                    ${mother ? this.renderNode(mother) : '<div class="empty-node"></div>'}
                </div>
            `;
        }
        
        // Level 2: Main Person dan Sibling
        if (siblings.length > 0 || mainPerson) {
            // Urutkan sibling: kakak di kiri, diri sendiri di tengah, adik di kanan
            const olderSiblings = siblings.filter(s => 
                ['olderBrother', 'olderSister'].includes(s.relationship) || 
                s.relationship.includes('Kakak')
            );
            
            const youngerSiblings = siblings.filter(s => 
                ['youngerBrother', 'youngerSister'].includes(s.relationship) || 
                s.relationship.includes('Adik')
            );
            
            treeHTML += `
                <div class="main-level">
                    <!-- Kakak-kakak -->
                    <div class="siblings-left">
                        ${olderSiblings.map(sibling => this.renderNode(sibling)).join('')}
                    </div>
                    
                    <!-- Diri Sendiri -->
                    <div class="main-person-container">
                        ${this.renderNode(mainPerson)}
                    </div>
                    
                    <!-- Adik-adik -->
                    <div class="siblings-right">
                        ${youngerSiblings.map(sibling => this.renderNode(sibling)).join('')}
                    </div>
                </div>
            `;
        }
        
        // Level 3: Pasangan (jika ada)
        if (spouse) {
            treeHTML += `
                <div class="spouse-level">
                    ${this.renderNode(spouse)}
                </div>
            `;
        }
        
        // Level 4: Anak-anak (jika ada)
        if (children.length > 0) {
            treeHTML += `
                <div class="children-level">
                    ${children.map(child => this.renderNode(child)).join('')}
                </div>
            `;
        }
        
        treeNodes.innerHTML = treeHTML;
        
        // Add click events to all nodes
        document.querySelectorAll('.tree-node').forEach(node => {
            const memberId = parseInt(node.dataset.id);
            node.addEventListener('click', () => {
                this.selectMember(memberId);
            });
        });
        
        // Draw connecting lines
        setTimeout(() => this.drawFamilyLines(mainPerson, parents, siblings, spouse, children), 100);
    }
    
    // Render node individual
    renderNode(member) {
        if (!member) return '';
        const isSelected = member.id === this.selectedMemberId;
        const typeClass = member.gender || 'other';
        
        return `
            <div class="tree-node ${typeClass} ${isSelected ? 'selected' : ''}" data-id="${member.id}">
                <div class="node-name">${member.name}</div>
                <div class="node-relationship">${member.relationship}</div>
                <div class="node-gender">${member.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</div>
            </div>
        `;
    }
    
    // Gambar garis penghubung dengan struktur yang benar
    drawFamilyLines(mainPerson, parents, siblings, spouse, children) {
        const svg = document.getElementById('treeLines');
        if (!svg) return;
        
        svg.innerHTML = '';
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        
        // Get node positions
        const nodePositions = {};
        document.querySelectorAll('.tree-node').forEach(node => {
            const rect = node.getBoundingClientRect();
            const containerRect = svg.getBoundingClientRect();
            const id = parseInt(node.dataset.id);
            
            nodePositions[id] = {
                x: rect.left + rect.width/2 - containerRect.left,
                y: rect.top + rect.height/2 - containerRect.top
            };
        });
        
        // 1. Garis dari orang tua ke semua anak (termasuk diri sendiri dan sibling)
        parents.forEach(parent => {
            if (nodePositions[parent.id]) {
                // Garis ke diri sendiri
                if (mainPerson && nodePositions[mainPerson.id]) {
                    this.drawLine(svg, nodePositions[parent.id], nodePositions[mainPerson.id], '#3498db');
                }
                
                // Garis ke semua sibling
                siblings.forEach(sibling => {
                    if (nodePositions[sibling.id]) {
                        this.drawLine(svg, nodePositions[parent.id], nodePositions[sibling.id], '#3498db');
                    }
                });
            }
        });
        
        // 2. Garis dari diri sendiri ke pasangan
        if (mainPerson && spouse && nodePositions[mainPerson.id] && nodePositions[spouse.id]) {
            this.drawLine(svg, nodePositions[mainPerson.id], nodePositions[spouse.id], '#9b59b6', true);
        }
        
        // 3. Garis dari diri sendiri (dan pasangan) ke anak-anak
        children.forEach(child => {
            if (nodePositions[child.id]) {
                // Garis dari diri sendiri ke anak
                if (mainPerson && nodePositions[mainPerson.id]) {
                    this.drawLine(svg, nodePositions[mainPerson.id], nodePositions[child.id], '#2ecc71');
                }
                
                // Garis dari pasangan ke anak
                if (spouse && nodePositions[spouse.id]) {
                    this.drawLine(svg, nodePositions[spouse.id], nodePositions[child.id], '#2ecc71');
                }
            }
        });
    }
    
    // Helper function untuk menggambar garis
    drawLine(svg, from, to, color, isDashed = false) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', from.x);
        line.setAttribute('y1', from.y);
        line.setAttribute('x2', to.x);
        line.setAttribute('y2', to.y);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '2');
        if (isDashed) {
            line.setAttribute('stroke-dasharray', '5,5');
        }
        svg.appendChild(line);
        
        // Tambahkan panah untuk hubungan orang tua-anak
        if (color === '#3498db' || color === '#2ecc71') {
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const unitX = dx / length;
            const unitY = dy / length;
            
            const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            const points = `
                ${to.x},${to.y}
                ${to.x - 10*unitX + 5*unitY},${to.y - 10*unitY - 5*unitX}
                ${to.x - 10*unitX - 5*unitY},${to.y - 10*unitY + 5*unitX}
            `;
            arrow.setAttribute('points', points);
            arrow.setAttribute('fill', color);
            svg.appendChild(arrow);
        }
    }
    
    selectMember(memberId) {
        this.selectedMemberId = memberId;
        const member = this.members.find(m => m.id === memberId);
        
        if (member) {
            // Get all relationships for this member
            const relationshipsFrom = this.relationships.filter(r => r.from === memberId);
            const relationshipsTo = this.relationships.filter(r => r.to === memberId);
            
            let relationshipsHTML = '<div class="relationship-list">';
            
            // Add parents
            const parents = this.getParents(member);
            if (parents.length > 0) {
                relationshipsHTML += '<p><strong>Orang Tua:</strong></p>';
                parents.forEach(parent => {
                    relationshipsHTML += `<p>• ${parent.name} (${parent.relationship})</p>`;
                });
            }
            
            // Add children
            const children = this.getChildren(member);
            if (children.length > 0) {
                relationshipsHTML += '<p><strong>Anak-anak:</strong></p>';
                children.forEach(child => {
                    relationshipsHTML += `<p>• ${child.name} (${child.relationship})</p>`;
                });
            }
            
            // Add siblings
            const siblings = this.getSiblings(member);
            if (siblings.length > 0) {
                relationshipsHTML += '<p><strong>Saudara:</strong></p>';
                siblings.forEach(sibling => {
                    relationshipsHTML += `<p>• ${sibling.name} (${sibling.relationship})</p>`;
                });
            }
            
            // Add spouse
            const spouse = this.getSpouse(member);
            if (spouse) {
                relationshipsHTML += `<p><strong>Pasangan:</strong> ${spouse.name}</p>`;
            }
            
            relationshipsHTML += '</div>';
            
            const selectedPlaceholder = document.getElementById('selectedPlaceholder');
            selectedPlaceholder.innerHTML = `
                <div class="selected-member">
                    <i class="fas fa-user"></i>
                    <h4>${member.name}</h4>
                    <p>${member.relationship}</p>
                    <p>Gender: ${member.gender === 'male' ? 'Laki-laki' : 'Perempuan'}</p>
                    ${relationshipsHTML}
                </div>
            `;
        }
        
        // Update node selection in tree
        document.querySelectorAll('.tree-node').forEach(node => {
            const nodeId = parseInt(node.dataset.id);
            if (nodeId === memberId) {
                node.classList.add('selected');
            } else {
                node.classList.remove('selected');
            }
        });
    }
    
    deleteMember(memberId) {
        // Remove member
        this.members = this.members.filter(m => m.id !== memberId);
        
        // Remove relationships involving this member
        this.relationships = this.relationships.filter(r => 
            r.from !== memberId && r.to !== memberId
        );
        
        this.selectedMemberId = null;
        this.updateStats();
        this.renderTree();
        
        const selectedPlaceholder = document.getElementById('selectedPlaceholder');
        selectedPlaceholder.innerHTML = `
            <i class="fas fa-user"></i>
            <p>No member selected</p>
            <p>Click on a family member to select</p>
        `;
    }
    
    resetTree() {
        this.members = [];
        this.relationships = [];
        this.selectedMemberId = null;
        this.nextId = 1;
        this.generations = 0;
        
        this.updateStats();
        this.renderTree();
        
        const selectedPlaceholder = document.getElementById('selectedPlaceholder');
        selectedPlaceholder.innerHTML = `
            <i class="fas fa-user"></i>
            <p>No member selected</p>
            <p>Click on a family member to select</p>
        `;
        
        alert('Tree has been reset');
    }
    
    // PERBAIKAN: Contoh tree dengan struktur yang benar
    loadExampleTree() {
        this.resetTree();
        
        // Reset ID
        this.nextId = 1;
        
        // Add example members dengan struktur yang benar
        const exampleMembers = [
            // Orang Tua (Generation -1)
            { name: "Ahmad Susanto", gender: "male", relationship: "Ayah Kandung", type: "parent", generation: -1 },
            { name: "Sri Rahayu", gender: "female", relationship: "Ibu Kandung", type: "parent", generation: -1 },
            
            // Diri Sendiri dan Sibling (Generation 0)
            { name: "Budi Santoso", gender: "male", relationship: "Kakak Laki-laki", type: "sibling", generation: 0 },
            { name: "Salsabila Azahra", gender: "female", relationship: "Diri Sendiri", type: "yourself", generation: 0 },
            { name: "Dewi Anggraini", gender: "female", relationship: "Adik Perempuan", type: "sibling", generation: 0 },
            
            // Pasangan (Generation 0)
            { name: "Rudi Hartono", gender: "male", relationship: "Suami dari Salsabila", type: "spouse", generation: 0 },
            
            // Anak-anak (Generation 1)
            { name: "Arif Hidayat", gender: "male", relationship: "Anak Laki-laki (Kandung)", type: "child", generation: 1 },
            { name: "Maya Indah", gender: "female", relationship: "Anak Perempuan (Kandung)", type: "child", generation: 1 },
        ];
        
        // Tambahkan semua anggota
        exampleMembers.forEach(member => {
            this.members.push({
                id: this.nextId++,
                ...member
            });
        });
        
        // PERBAIKAN PENTING: Hubungan yang BENAR
        // Orang tua ke semua anak (termasuk sibling)
        this.relationships = [
            // Ayah ke semua anak
            { from: 1, to: 3, type: "father" }, // Ayah ke Budi (kakak)
            { from: 1, to: 4, type: "father" }, // Ayah ke Salsabila (diri sendiri)
            { from: 1, to: 5, type: "father" }, // Ayah ke Dewi (adik)
            
            // Ibu ke semua anak
            { from: 2, to: 3, type: "mother" }, // Ibu ke Budi
            { from: 2, to: 4, type: "mother" }, // Ibu ke Salsabila
            { from: 2, to: 5, type: "mother" }, // Ibu ke Dewi
            
            // Hubungan sibling
            { from: 3, to: 4, type: "olderBrother" }, // Budi ke Salsabila
            { from: 4, to: 5, type: "olderSister" },  // Salsabila ke Dewi
            { from: 3, to: 5, type: "olderBrother" }, // Budi ke Dewi
            
            // Pasangan
            { from: 4, to: 6, type: "husband" }, // Salsabila ke Rudi
            
            // Anak-anak
            { from: 4, to: 7, type: "biologicalSon" },  // Salsabila ke Arif
            { from: 6, to: 7, type: "biologicalSon" },  // Rudi ke Arif
            { from: 4, to: 8, type: "biologicalDaughter" }, // Salsabila ke Maya
            { from: 6, to: 8, type: "biologicalDaughter" }, // Rudi ke Maya
        ];
        
        this.updateStats();
        this.renderTree();
        
        alert('Contoh pohon keluarga dimuat dengan struktur yang benar!');
        alert('Perhatikan: Sibling (Budi dan Dewi) sekarang TERHUBUNG dengan Orang Tua (Ahmad dan Sri)');
    }
    
    updateStats() {
        const membersCount = this.members.length;
        const relationshipsCount = this.relationships.length;
        
        document.getElementById('membersCount').textContent = membersCount;
        document.getElementById('relationshipsCount').textContent = relationshipsCount;
        document.getElementById('generationsCount').textContent = this.generations;
    }
    
    exportData() {
        const data = {
            members: this.members,
            relationships: this.relationships,
            metadata: {
                exportedAt: new Date().toISOString(),
                totalMembers: this.members.length,
                totalRelationships: this.relationships.length,
                generations: this.generations
            }
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = 'family-tree-data.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        alert('Data pohon keluarga berhasil diekspor');
    }
}

// Initialize the application
const familyTree = new FamilyTree();

// Handle window resize
window.addEventListener('resize', () => {
    familyTree.renderTree();
});

// Add hover effects to all buttons
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to member options
    document.querySelectorAll('.member-option').forEach(option => {
        option.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        option.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});