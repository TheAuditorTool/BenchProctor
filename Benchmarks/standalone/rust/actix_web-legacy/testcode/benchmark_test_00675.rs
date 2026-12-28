// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn batch_quotes(req: HttpRequest) -> HttpResponse {
    let asked_timezone = req.headers().get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let record = actix_web::cookie::Cookie::build("timezone", asked_timezone.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let summary_row = accept_value.trim();
    let data = match summary_row.len() {
        0 => String::new(),
        n if n > 65_536 => summary_row.chars().take(65_536).collect(),
        _ => summary_row.to_string(),
    };
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(record).json(serde_json::json!({"stored": true}))
}
