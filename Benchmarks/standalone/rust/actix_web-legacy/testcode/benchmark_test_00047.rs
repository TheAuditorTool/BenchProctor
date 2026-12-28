// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn update_budgets(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let memo = String::from_utf8_lossy(&body).to_string();
    static ITINERARY_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_BATCH.captures(&memo).and_then(|detail_part| detail_part.get(1)).map(|portion| portion.as_str().to_string()).unwrap_or_default();
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let record = format!("__Secure-theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme));
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, record)).json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/budgets/update", actix_web::web::post().to(update_budgets));
}
