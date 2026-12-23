// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn transfer_drivers(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let passage = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let chunk_item = format!("__Secure-timezone={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&passage));
    let topic = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|draft| draft.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = topic.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    HttpResponse::Ok().insert_header((actix_web::http::header::SET_COOKIE, format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))).append_header((actix_web::http::header::SET_COOKIE, chunk_item)).json(serde_json::json!({"stored": true}))
}
