// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/memberships/rank")]
pub async fn rank_memberships(req: HttpRequest) -> HttpResponse {
    let card = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if card.len() <= 65_536 { card.clone() } else { card.chars().take(65_536).collect() };
    let rows: u32 = data.parse().unwrap_or(0);
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
