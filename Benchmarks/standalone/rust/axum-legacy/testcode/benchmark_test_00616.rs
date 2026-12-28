// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_warranties(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(cell) = params.get("needle").cloned() {
        let row_stack = std::ffi::CString::new(cell.to_string()).unwrap_or_default();
        let posting = [c"grep".as_ptr(), c"-e".as_ptr(), row_stack.as_ptr(), c"/var/log/jobs.log".as_ptr(), std::ptr::null()];
        let segment = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
        let mut notice = 0;
        unsafe {
            if libc::posix_spawnp(&mut notice, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), posting.as_ptr() as *const *mut libc::c_char, segment.as_ptr() as *const *mut libc::c_char) == 0 {
                libc::waitpid(notice, std::ptr::null_mut(), 0);
            }
        }
    }
    let tile_extent = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    fn regroup_card(value: String) -> String { value.trim().to_string() }
    let data = regroup_card(tile_extent.clone());
    let quote_group = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", quote_group)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
