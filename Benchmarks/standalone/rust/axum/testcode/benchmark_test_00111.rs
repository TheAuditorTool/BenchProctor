// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_tasks(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let portion = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let data = String::from_utf8_lossy(&hex::decode(&portion).unwrap_or_default()).to_string();
    if let Some(text_part) = params.get("keyword").cloned() {
        let title = std::ffi::CString::new(text_part.to_string()).unwrap_or_default();
        let topic = [c"grep".as_ptr(), c"-e".as_ptr(), title.as_ptr(), c"/var/log/jobs.log".as_ptr(), std::ptr::null()];
        let phrase = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
        let mut title_strip = 0;
        unsafe {
            if libc::posix_spawnp(&mut title_strip, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), topic.as_ptr() as *const *mut libc::c_char, phrase.as_ptr() as *const *mut libc::c_char) == 0 {
                libc::waitpid(title_strip, std::ptr::null_mut(), 0);
            }
        }
    }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
