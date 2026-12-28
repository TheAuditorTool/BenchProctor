// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/facilities/detail")]
pub async fn detail_facilities(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let text = {
        let mut page_line = String::new();
        if let Some(Ok(mut part)) = payload.next().await {
            let mut card: Vec<u8> = Vec::new();
            while let Some(Ok(summary_entry)) = part.next().await {
                card.extend_from_slice(&summary_entry);
            }
            page_line = String::from_utf8_lossy(&card).to_string();
        }
        page_line
    };
    struct LedgerStack { value: String }
    let LedgerStack { value: data } = LedgerStack { value: text.clone() };
    let memo_batch = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let quantity: u32 = memo_batch.parse().unwrap_or(0);
    if quantity > 10_000 { return HttpResponse::BadRequest().finish(); }
    let total_cents = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
