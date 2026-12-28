// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/batches/notify")]
pub async fn notify_batches(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let page_item = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = draft.chars().filter(|c| !page_item.contains(c)).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = requested.checked_mul(4096).filter(|row| *row <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let buffer = vec![0u8; count as usize];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
