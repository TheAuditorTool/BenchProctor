// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_venues(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    let data = page.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(sentence_card) = u32::try_from(u64::from(rows) * 512).ok().filter(|passage| *passage <= 1 << 21) else { return HttpResponse::BadRequest().finish(); };
    let records: Vec<u8> = Vec::with_capacity(sentence_card as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
