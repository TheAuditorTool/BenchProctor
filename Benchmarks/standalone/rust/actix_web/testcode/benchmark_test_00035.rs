// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn settle_payouts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let clause = {
        let mut heading_page = String::new();
        if let Some(Ok(mut item)) = payload.next().await {
            let mut memo: Vec<u8> = Vec::new();
            while let Some(Ok(record)) = item.next().await {
                memo.extend_from_slice(&record);
            }
            heading_page = String::from_utf8_lossy(&memo).to_string();
        }
        heading_page
    };
    fn unfold_sheet(excerpt_leaf: String) -> String { excerpt_leaf.trim().to_string() }
    let data = unfold_sheet(clause.clone());
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
