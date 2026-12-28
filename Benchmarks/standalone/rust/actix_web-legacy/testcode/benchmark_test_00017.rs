// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/invoices/publish")]
pub async fn publish_invoices(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let posting = String::from_utf8_lossy(&body).to_string();
    static CANVAS_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CANVAS_FIELD.captures(&posting).and_then(|content_row| content_row.get(1)).map(|content| content.as_str().to_string()).unwrap_or_default();
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let portion = format!("__Secure-theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme));
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, portion)).json(serde_json::json!({"stored": true}))
}
