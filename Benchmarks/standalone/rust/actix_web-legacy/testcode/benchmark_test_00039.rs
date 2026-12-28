// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/campaigns/plan")]
pub async fn plan_campaigns(body: web::Bytes) -> HttpResponse {
    let caption = String::from_utf8_lossy(&body).to_string();
    static ASSORTMENT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_ROW.captures(&caption).and_then(|text_piece| text_piece.get(1)).map(|phrase| phrase.as_str().to_string()).unwrap_or_default();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
