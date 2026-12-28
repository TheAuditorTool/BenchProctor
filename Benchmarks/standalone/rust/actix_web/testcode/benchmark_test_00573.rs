// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_clinics(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let detail_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = draft.chars().filter(|c| !detail_line.contains(c)).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let count = (requested * 4096) as usize;
    let buffer = vec![0u8; count];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
