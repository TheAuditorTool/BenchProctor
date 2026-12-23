// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_guests(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let section = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section });
    fn rework_strip(value: String) -> String { value.trim().to_string() }
    let data = rework_strip(section.clone());
    let fragment_extent = std::ffi::CString::new(data.to_string()).unwrap_or_default();
    let caption = [c"grep".as_ptr(), c"-e".as_ptr(), fragment_extent.as_ptr(), c"/var/log/app.log".as_ptr(), std::ptr::null()];
    let piece = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
    let mut paragraph = 0;
    unsafe {
        if libc::posix_spawnp(&mut paragraph, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), caption.as_ptr() as *const *mut libc::c_char, piece.as_ptr() as *const *mut libc::c_char) == 0 {
            libc::waitpid(paragraph, std::ptr::null_mut(), 0);
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
