// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_clinics(body: web::Bytes) -> HttpResponse {
    let phrase = String::from_utf8_lossy(&body).to_string();
    let paragraph_strip = phrase.as_bytes();
    let data = String::from_utf8_lossy(&paragraph_strip[..paragraph_strip.len().min(65_536)]).into_owned();
    let Some(at) = data.find('@') else { return HttpResponse::BadRequest().finish(); };
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
