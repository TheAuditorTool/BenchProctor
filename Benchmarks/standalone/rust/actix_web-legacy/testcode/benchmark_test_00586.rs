// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_orders(body: web::Bytes) -> HttpResponse {
    let piece = String::from_utf8_lossy(&body).to_string();
    let data = piece.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
