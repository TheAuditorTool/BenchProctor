// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_seasons(body: web::Bytes) -> HttpResponse {
    let summary = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", summary);
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
