// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/addresses/reopen")]
pub async fn reopen_addresses(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = draft.chars().take(1_048_576).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = u32::try_from(u64::from(requested) * 4096).ok().filter(|note_record| *note_record <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let buffer = vec![0u8; count as usize];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
