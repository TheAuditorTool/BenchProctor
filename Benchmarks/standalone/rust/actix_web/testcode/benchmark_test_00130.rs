// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_departments(req: HttpRequest) -> HttpResponse {
    let subject = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", subject).ok();
    let Ok(section_tile) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let Some(tile) = section_tile.host_str() else { return HttpResponse::BadRequest().finish(); };
    if tile.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
