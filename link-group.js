// A link-group (e.g. "writings") splits into its sub-links while the mouse is over it.
// On touch screens (no hover) a tap toggles it instead, and tapping elsewhere or Esc merges it back.
// 'settled' is added once the split has finished; only then do the sub-links take the mouse.
// The page and photo take the group's colour for as long as it is open, wherever the mouse is inside it.
function setOpen(g, open) {
    g.classList.toggle('open', open);
    if (open) hoverColour(g.querySelector('.link'));
    else {
        g.classList.remove('settled');
        resetColour();
    }
}

function toggleGroup(e) {
    e.preventDefault();
    const g = e.currentTarget.parentElement;
    setOpen(g, !g.classList.contains('open'));
}

function closeGroups(except) {
    document.querySelectorAll('.link-group.open').forEach(g => { if (g !== except) setOpen(g, false); });
}

document.addEventListener('click', e => closeGroups(e.target.closest('.link-group')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeGroups(); });

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.link-group').forEach(g => {
        g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setOpen(g, true); });
        g.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setOpen(g, false); });
        g.addEventListener('transitionend', e => {
            if (e.target === g && e.propertyName === 'width' && g.classList.contains('open')) g.classList.add('settled');
        });
    });
});
