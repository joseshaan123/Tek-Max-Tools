document.addEventListener('DOMContentLoaded', () => {
        const appState = {
            currentStart: 1,
            currentEnd: 7,
            totalItems: 7,
            activeView: 'list'
        };

        // Try It Yourself Animation
        const tryItBtn = document.getElementById('tryItBtn');
        const container = document.getElementById('appContainer');

        if (tryItBtn && container) {
            tryItBtn.addEventListener('click', () => {
                tryItBtn.style.backgroundColor = '#fdfdfd';
                tryItBtn.style.color = '#714B67';
                tryItBtn.style.boxShadow = '0 4px 12px rgba(113, 75, 103, 0.15)';
                tryItBtn.style.border = '1px solid #714B67';

                container.style.border = '2px solid #714B67';
                container.style.boxShadow = '0 0 15px rgba(113, 75, 103, 0.25)';

                setTimeout(() => {
                    tryItBtn.style.backgroundColor = '#714B67';
                    tryItBtn.style.color = '#ffffff';
                    tryItBtn.style.boxShadow = 'none';
                    tryItBtn.style.border = '1px solid #714B67';

                    container.style.border = '1px solid #dee2e6';
                    container.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
                }, 1000);
            });
        }

        // Device Switcher Logic
        function setDevice(type, userClicked = false) {
            const buttons = document.querySelectorAll('.device-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            
            if (type === 'phone') {
                if (userClicked) container.style.width = '380px';
                document.getElementById('btnPhone')?.classList.add('active');
            } else if (type === 'tab') {
                if (userClicked) container.style.width = '640px';
                document.getElementById('btnTab')?.classList.add('active');
            } else {
                if (userClicked) container.style.width = '100%';
                document.getElementById('btnLaptop')?.classList.add('active');
            }
        }

        document.getElementById('btnPhone')?.addEventListener('click', () => setDevice('phone', true));
        document.getElementById('btnTab')?.addEventListener('click', () => setDevice('tab', true));
        document.getElementById('btnLaptop')?.addEventListener('click', () => setDevice('laptop', true));

        if (container) {
            setDevice('phone', false);
            const resizeObserver = new ResizeObserver(entries => {
                for (let entry of entries) {
                    const currentWidth = entry.contentRect.width;
                    if (currentWidth >= 360 && currentWidth <= 540) {
                        setDevice('phone', false);
                    } else if (currentWidth > 540 && currentWidth <= 720) {
                        setDevice('tab', false);
                    } else if (currentWidth > 720) {
                        setDevice('laptop', false);
                    }
                }
            });
            resizeObserver.observe(container);
        }

        // Pagination Controls
        const pageIndicator = document.getElementById('pageIndicator');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        function updateUI() {
            if (pageIndicator) pageIndicator.textContent = `${appState.currentStart}-${appState.currentEnd} / ${appState.totalItems}`;
            if (prevBtn) prevBtn.style.opacity = appState.currentStart === 1 ? '0.5' : '1';
            if (nextBtn) nextBtn.style.opacity = appState.currentEnd >= appState.totalItems ? '0.5' : '1';
        }

        nextBtn?.addEventListener('click', () => {
            if (appState.currentEnd < appState.totalItems) {
                appState.currentStart += 1;
                appState.currentEnd += 1;
                updateUI();
            }
        });

        prevBtn?.addEventListener('click', () => {
            if (appState.currentStart > 1) {
                appState.currentStart -= 1;
                appState.currentEnd -= 1;
                updateUI();
            }
        });

        // View Switcher (List vs Kanban)
        const listView = document.getElementById('listView');
        const kanbanView = document.getElementById('kanbanView');

        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const type = btn.getAttribute('data-view');
                appState.activeView = type;

                if (type === 'kanban') {
                    if (listView) listView.style.display = 'none';
                    if (kanbanView) kanbanView.style.display = 'flex';
                } else {
                    if (kanbanView) kanbanView.style.display = 'none';
                    if (listView) listView.style.display = 'block';
                }
            });
        });

        // Selection & Toolbar Logic (Fixed non-destructive toggling)
        const selectAllCheckbox = document.getElementById('selectAll');
        const rowCheckboxes = document.querySelectorAll('.row-checkbox');
        const searchInput = document.getElementById('searchInput');
        const selectionToolbar = document.getElementById('selectionToolbar');
        const selectionCount = document.getElementById('selectionCount');

        function updateSelectionState() {
            const checkedBoxes = Array.from(rowCheckboxes).filter(cb => cb.checked);
            const checkedCount = checkedBoxes.length;

            if (checkedCount > 0) {
                if (searchInput) searchInput.style.display = 'none';
                if (selectionToolbar) selectionToolbar.style.display = 'flex';
                if (selectionCount) selectionCount.textContent = `${checkedCount} selected`;
            } else {
                if (selectionToolbar) selectionToolbar.style.display = 'none';
                if (searchInput) searchInput.style.display = 'block';
                if (selectAllCheckbox) selectAllCheckbox.checked = false;
            }
        }

        selectAllCheckbox?.addEventListener('change', (e) => {
            rowCheckboxes.forEach(cb => cb.checked = e.target.checked);
            updateSelectionState();
        });

        rowCheckboxes.forEach(cb => {
            cb.addEventListener('click', (e) => e.stopPropagation());
            cb.addEventListener('change', updateSelectionState);
        });

        // Search Filter Logic
        searchInput?.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            document.querySelectorAll('#listView tbody tr').forEach(row => {
                row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
            });
            document.querySelectorAll('.kanban-card').forEach(card => {
                card.style.display = card.textContent.toLowerCase().includes(query) ? 'block' : 'none';
            });
        });

        // Print Selected Properties functionality
        document.getElementById('printSelectedBtn')?.addEventListener('click', () => {
            const checkedBoxes = document.querySelectorAll('.row-checkbox:checked');
            if (checkedBoxes.length === 0) return;

            let printContent = `
                <html>
                <head>
                    <title>Property_Offers_Report</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 40px; color: #212529; }
                        .header-info { margin-bottom: 30px; }
                        .company-title { font-weight: bold; font-size: 16px; }
                        .company-address { font-size: 13px; color: #555; line-height: 1.4; margin-top: 5px; }
                        .logo-box { font-weight: bold; font-size: 15px; margin-bottom: 8px; }
                        .property-document { page-break-after: always; margin-bottom: 50px; border-bottom: 1px solid #ccc; padding-bottom: 40px; }
                        .property-title { font-size: 26px; font-weight: bold; margin-bottom: 12px; }
                        .property-detail { font-size: 14px; margin-bottom: 6px; }
                        .offers-msg { font-size: 14px; color: #444; margin-top: 15px; }
                        .page-footer { font-size: 12px; color: #777; margin-top: 30px; }
                    </style>
                </head>
                <body>
            `;

            checkedBoxes.forEach((cb, index) => {
                const propertyName = cb.value;
                const expectedPrice = cb.getAttribute('data-price');

                printContent += `
                    <div class="property-document">
                        <div class="logo-box">📷 Your logo</div>
                        <div class="header-info">
                            <div class="company-title">YourCompany</div>
                            <div class="company-address">
                                8000 Marina Blvd, Suite 300<br>
                                Brisbane CA 94005<br>
                                United Arab Emirates
                            </div>
                        </div>
                        <div class="property-title">${propertyName}</div>
                        <div class="property-detail"><strong>Expected Price:</strong> ${expectedPrice}</div>
                        <div class="property-detail"><strong>Status:</strong> New</div>
                        <div class="offers-msg">No offers have been received yet for this property.</div>
                        <div class="page-footer">Page ${index + 1}/${checkedBoxes.length}</div>
                    </div>
                `;
            });

            printContent += `</body></html>`;

            const blob = new Blob([printContent], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const downloadLink = document.createElement('a');
            downloadLink.href = url;
            downloadLink.download = 'Property_Offers_Report.pdf';
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(url);

            const printWindow = window.open('', '_blank');
            if (printWindow) {
                printWindow.document.write(printContent);
                printWindow.document.close();
                printWindow.focus();
                setTimeout(() => {
                    printWindow.print();
                }, 500);
            }
        });

        // Row clicks & actions
        document.querySelectorAll('#listView tbody tr').forEach(row => {
            row.addEventListener('click', () => {
                const name = row.getAttribute('data-name');
                alert(`Opening Odoo Form View for: "${name}"`);
            });
        });

        document.querySelectorAll('.kanban-card').forEach(card => {
            card.addEventListener('click', () => {
                const name = card.getAttribute('data-name');
                alert(`Opening Odoo Form View for: "${name}"`);
            });
        });

        document.getElementById('newRecordBtn')?.addEventListener('click', () => {
            const name = prompt("Enter new property name:");
            if (name) {
                alert(`Creating new record "${name}" via Odoo model controller.`);
            }
        });

        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const groupName = btn.getAttribute('data-group');
                const name = prompt(`Add property to ${groupName}:`);
                if (name) {
                    const list = document.getElementById(`cards-${groupName}`);
                    if (list) {
                        const card = document.createElement('div');
                        card.className = 'kanban-card';
                        card.setAttribute('data-name', name);
                        card.innerHTML = `<div class="card-title">${name}</div><div class="card-text">Expected Price: 0.00</div>`;
                        card.addEventListener('click', () => alert(`Opening Odoo Form View for: "${name}"`));
                        list.appendChild(card);
                    }
                }
            });
        });

        document.getElementById('expandNoneCol')?.addEventListener('click', () => {
            alert(`Expanding collapsed group column: None`);
        });

        document.getElementById('actionsMenuBtn')?.addEventListener('click', () => {
            const checkedCount = document.querySelectorAll('.row-checkbox:checked').length;
            alert(`Actions menu clicked for ${checkedCount} items`);
        });
    });