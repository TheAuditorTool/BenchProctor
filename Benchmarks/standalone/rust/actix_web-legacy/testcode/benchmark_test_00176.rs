// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/positions/restore")]
pub async fn restore_positions(req: HttpRequest) -> HttpResponse {
    let passage = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", passage);
    let Some((sentence_lot, segment)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(sentence_lot), Ok(segment)) = (sentence_lot.parse::<u32>(), segment.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let part = vec![0u32; (sentence_lot * segment) as usize];
    log::info!("canvas ready, {} pixels", part.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
