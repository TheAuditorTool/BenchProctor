// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn review_articles(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut clause_line = String::new();
        while let Some(Ok(segment)) = payload.next().await {
            if let Some(phrase) = segment.content_disposition().and_then(|text| text.get_filename()) { clause_line = phrase.to_string(); break; }
        }
        clause_line
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", passage).ok();
    let detail_slip = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let Ok(quantity) = detail_slip.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    if quantity > 30_000 { return HttpResponse::BadRequest().finish(); }
    let mut entry_batch = [0u8; 12];
    entry_batch[..4].copy_from_slice(b"SETL");
    entry_batch[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    entry_batch[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(entry_batch));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/articles/review", actix_web::web::post().to(review_articles));
}
