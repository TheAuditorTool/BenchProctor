// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_jobs(path_id: web::Path<String>) -> HttpResponse {
    let extent = path_id.into_inner();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", extent)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
