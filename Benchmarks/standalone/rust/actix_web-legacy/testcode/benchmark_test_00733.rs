// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_parcels(body: web::Bytes) -> HttpResponse {
    let cell = String::from_utf8_lossy(&body).to_string();
    static BLUEPRINT_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = BLUEPRINT_CARD.captures(&cell).and_then(|segment_part| segment_part.get(1)).map(|paragraph| paragraph.as_str().to_string()).unwrap_or_default();
    static PATTERN_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !PATTERN_BLOCK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/parcels/notify", actix_web::web::post().to(notify_parcels));
}
