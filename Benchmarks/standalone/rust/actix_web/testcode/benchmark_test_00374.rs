// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_wishlists(req: HttpRequest) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let piece = format!("__Secure-timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone));
    let phrase_card = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&phrase_card)))).append_header((actix_web::http::header::SET_COOKIE, piece)).json(serde_json::json!({"stored": true}))
}
