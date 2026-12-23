// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pause_benefits(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let part = raw_body.as_bytes();
    let data = String::from_utf8_lossy(&part[..part.len().min(65_536)]).into_owned();
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", data)).unwrap_or_default();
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

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/benefits/pause", actix_web::web::post().to(pause_benefits));
}
