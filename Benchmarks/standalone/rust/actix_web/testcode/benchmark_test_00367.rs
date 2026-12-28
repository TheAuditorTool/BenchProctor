// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/carriers/lock")]
pub async fn lock_carriers(body: web::Bytes) -> HttpResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&title) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &title);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
