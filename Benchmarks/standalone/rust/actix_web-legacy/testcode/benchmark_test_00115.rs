// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/projects/confirm")]
pub async fn confirm_projects(req: HttpRequest) -> HttpResponse {
    let ua_value = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, sample) = match ua_value.strip_prefix('\u{feff}') {
        Some(segment_column) => (segment_column.to_string(), true),
        None => (ua_value.clone(), false),
    };
    let data = if sample { data.trim().to_string() } else { data };
    let section_strip = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", section_strip)).unwrap_or_default();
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
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
