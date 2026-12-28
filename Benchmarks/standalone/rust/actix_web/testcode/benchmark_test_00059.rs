// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_stores(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(listing) = query.get("sort").cloned() {
        static PROFILE_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PROFILE_PAGE.is_match(&listing) { return HttpResponse::BadRequest().finish(); }
        log::info!("sort set to {}", listing);
    }
    let title_row = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title_row });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", title_row).ok();
    if !["ls", "cat", "date", "whoami"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/stores/extend", actix_web::web::post().to(extend_stores));
}
