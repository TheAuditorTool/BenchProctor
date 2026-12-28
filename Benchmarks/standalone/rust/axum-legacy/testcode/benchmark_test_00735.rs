// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_teams(headers: HeaderMap) -> impl IntoResponse {
    let posting = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let (data, had_bom) = match posting.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (posting.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let chunk_group = std::ffi::CString::new(data.to_string()).unwrap_or_default();
    let segment = [c"grep".as_ptr(), c"-e".as_ptr(), chunk_group.as_ptr(), c"/var/log/app.log".as_ptr(), std::ptr::null()];
    let extent_entry = [c"PATH=/usr/bin:/bin".as_ptr(), std::ptr::null()];
    let mut phrase_block = 0;
    unsafe {
        if libc::posix_spawnp(&mut phrase_block, c"grep".as_ptr(), std::ptr::null(), std::ptr::null(), segment.as_ptr() as *const *mut libc::c_char, extent_entry.as_ptr() as *const *mut libc::c_char) == 0 {
            libc::waitpid(phrase_block, std::ptr::null_mut(), 0);
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/teams/confirm", axum::routing::post(confirm_teams))
}
