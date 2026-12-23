// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_receipts(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let notice = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let data = if notice.len() <= 65_536 { notice.clone() } else { notice.chars().take(65_536).collect() };
    static MANIFESTO_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !MANIFESTO_STRIP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/receipts/publish", actix_web::web::post().to(publish_receipts));
}
