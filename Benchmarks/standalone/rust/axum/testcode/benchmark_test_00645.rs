// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_packages(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let data = urlencoding::decode(&field_value).unwrap_or_default().to_string();
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let processed = data.clone();
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", processed)).unwrap_or_default();
    let mut listing = String::new();
    unsafe {
        let stream = libc::popen(pipeline.as_ptr(), c"r".as_ptr());
        if !stream.is_null() {
            let mut line = [0 as libc::c_char; 512];
            while !libc::fgets(line.as_mut_ptr(), line.len() as libc::c_int, stream).is_null() {
                listing.push_str(&std::ffi::CStr::from_ptr(line.as_ptr()).to_string_lossy());
            }
            libc::pclose(stream);
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
