// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_carriers(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let data = format!("{:.65535}", header_value);
    let piece: u32 = data.parse().unwrap_or(0);
    let Some(notice_row) = piece.checked_mul(4096).filter(|page| *page <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let passage = vec![0u8; notice_row as usize];
    log::info!("upload buffer ready, {} bytes", passage.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
