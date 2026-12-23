// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/fulfillments/rank")]
pub async fn rank_fulfillments(req: HttpRequest) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let entry = format!("__Secure-timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_timezone));
    let quote_row = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&quote_row)))).append_header((actix_web::http::header::SET_COOKIE, entry)).json(serde_json::json!({"stored": true}))
}
