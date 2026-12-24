import { $, on, safe, icon, toast, initials } from '../core.js';
import { D, saveProfile, changePassword, waiting, courseOf } from '../data.js';
// Photos are made small on the device first, so any phone photo works and uploads use little data.
async function shrink(file) {
  const b = await createImageBitmap(file), s = Math.min(b.width, b.height), c = document.createElement('canvas'); c.width = c.height = 400;
  c.getContext('2d').drawImage(b, (b.width - s) / 2, (b.height - s) / 2, s, s, 0, 0, 400, 400); return new Promise((r, j) => c.toBlob(x => x ? r(x) : j(new Error('photo')), 'image/jpeg', .86));
}
export function account(root, { refresh, leave }) {
  const u = D.user; let photo = null;
  root.innerHTML = `<div class="wrap read"><header class="head"><h1>Account</h1><p>${u.role === 'tutor' ? 'Tutor' : `${courseOf(u).level}, ${safe(courseOf(u).title)}`}${u.email ? `. You sign in with ${safe(u.email)}` : ''}.</p></header>
  <form class="block" id="f-profile"><h2>Your profile</h2><div class="row"><span class="face huge">${u.avatar_url ? `<img src="${safe(u.avatar_url)}" alt="">` : safe(initials(u.full_name))}</span>${u.demo ? '' : `<label class="btn quiet file">Choose a photo<input type="file" id="photo-file" accept="image/*"></label>`}</div><label for="full-name">Your name</label><input id="full-name" value="${safe(u.full_name)}" minlength="2" maxlength="80" autocomplete="name" required><button class="btn">Save profile</button></form>
  ${u.demo ? '' : `<form class="block" id="f-pass"><h2>Change password</h2><label for="new-password">New password, at least 8 characters</label><input id="new-password" type="password" minlength="8" autocomplete="new-password" required><label for="new-password2">The same password again</label><input id="new-password2" type="password" minlength="8" autocomplete="new-password" required><button class="btn">Change password</button></form>`}
  <section class="block"><h2>This device</h2><p>${u.demo ? 'You are looking at sample data. It stays in this browser.' : waiting() ? `${waiting()} changes are waiting to be sent. Connect to the internet before you sign out.` : 'Everything is saved. After your first visit, lessons and practice also open without internet.'}</p><button class="btn quiet" data-out>${icon('out', 18)} Sign out</button></section></div>`;
  $('#photo-file', root)?.addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { photo = await shrink(f); $('.face', root).innerHTML = `<img alt="" src="${URL.createObjectURL(photo)}">`; } catch { toast('This picture cannot be opened. Try a JPG or PNG.', 'bad'); } });
  $('#f-profile', root).addEventListener('submit', async e => { e.preventDefault(); const n = $('#full-name', root).value.trim(), b = $('button', e.target); if (n.length < 2) return; b.disabled = true; try { await saveProfile(n, photo); photo = null; refresh(); toast('Profile saved', 'good'); } catch (x) { toast('Your profile was not saved: ' + x.message, 'bad'); } b.disabled = false; });
  $('#f-pass', root)?.addEventListener('submit', async e => { e.preventDefault(); const a = $('#new-password', root).value; if (a !== $('#new-password2', root).value) return toast('The two passwords are different.', 'bad'); try { await changePassword(a); e.target.reset(); toast('Password changed', 'good'); } catch (x) { toast(x.message, 'bad'); } });
  on(root, 'click', '[data-out]', leave);
}
