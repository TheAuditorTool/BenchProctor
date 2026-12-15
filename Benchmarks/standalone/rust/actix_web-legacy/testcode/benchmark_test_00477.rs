// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_trips(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
