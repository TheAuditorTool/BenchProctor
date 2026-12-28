// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/channels/extend")]
pub async fn extend_channels(req: HttpRequest) -> HttpResponse {
    let text = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if text.len() <= 65_536 { text.clone() } else { text.chars().take(65_536).collect() };
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(posting_group) = rows.checked_mul(512).filter(|part| *part <= 1 << 21) else { return HttpResponse::BadRequest().finish(); };
    let records: Vec<u8> = Vec::with_capacity(posting_group as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
