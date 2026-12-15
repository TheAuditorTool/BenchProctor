// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/patients/prioritize")]
pub async fn prioritize_patients(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let (data, had_bom) = match raw_body.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (raw_body.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let processed = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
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
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
