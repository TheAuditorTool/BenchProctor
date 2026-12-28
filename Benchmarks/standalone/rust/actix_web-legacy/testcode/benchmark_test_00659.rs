// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_registrations(path_id: web::Path<String>) -> HttpResponse {
    let extent = path_id.into_inner();
    static CANVAS_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BulletinGroup<'a> { #[validate(regex(path = *CANVAS_PAGE))] value: &'a str }
    if validator::Validate::validate(&BulletinGroup { value: &extent }).is_err() { return HttpResponse::BadRequest().finish(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", extent)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
