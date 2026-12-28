// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_reviews(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(entry) = params.get("needle").cloned() {
        let summary_record = std::ffi::CString::new(entry.to_string()).unwrap_or_default();
        let paragraph = [c"grep".as_ptr(), c"-e".as_ptr(), summary_record.as_ptr(), c"/var/log/jobs.log".as_ptr(), std::ptr::null()];
        let notice = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
        let mut segment = 0;
        unsafe {
            if libc::posix_spawnp(&mut segment, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), paragraph.as_ptr() as *const *mut libc::c_char, notice.as_ptr() as *const *mut libc::c_char) == 0 {
                libc::waitpid(segment, std::ptr::null_mut(), 0);
            }
        }
    }
    let sentence_unit = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    fn present_panel(value: String) -> String { value.trim().to_string() }
    let data = present_panel(sentence_unit.clone());
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
