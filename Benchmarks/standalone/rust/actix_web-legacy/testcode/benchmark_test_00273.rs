// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn duplicate_registrations(body: web::Bytes) -> HttpResponse {
    let phrase = String::from_utf8_lossy(&body).to_string();
    let content_card = phrase.as_bytes();
    let data = String::from_utf8_lossy(&content_card[..content_card.len().min(65_536)]).into_owned();
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
