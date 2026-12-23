// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_warranties(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let excerpt = raw_body.as_bytes();
    let data = String::from_utf8_lossy(&excerpt[..excerpt.len().min(65_536)]).into_owned();
    let subject_card = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", subject_card)).unwrap_or_default();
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

pub fn router() -> axum::Router {
    axum::Router::new().route("/warranties/resume", axum::routing::post(resume_warranties))
}
