// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn tally_itineraries(req: HttpRequest) -> HttpResponse {
    let segment = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if segment.len() <= 65_536 { segment.clone() } else { segment.chars().take(65_536).collect() };
    if let Some(at) = data.find('@') {
        let mail_domain = &data[at + 1..];
        let _ = mail_domain;
    } else { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
