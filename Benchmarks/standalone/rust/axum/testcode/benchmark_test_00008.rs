// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_contacts(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = referer_value.chars().filter(|c| !invisible.contains(c)).collect();
    let _pattern = std::ffi::CString::new(data.to_string()).unwrap_or_default();
    let _argv = [c"grep".as_ptr(), c"-e".as_ptr(), _pattern.as_ptr(), c"/var/log/app.log".as_ptr(), std::ptr::null()];
    let _env = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
    let mut _pid: libc::pid_t = 0;
    unsafe {
        if libc::posix_spawnp(&mut _pid, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), _argv.as_ptr() as *const *mut libc::c_char, _env.as_ptr() as *const *mut libc::c_char) == 0 {
            libc::waitpid(_pid, std::ptr::null_mut(), 0);
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
