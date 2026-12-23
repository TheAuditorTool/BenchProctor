// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn create_deliveries(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let item = {
        let mut quote_stack = String::new();
        if let Some(Ok(mut memo)) = payload.next().await {
            let mut sheet: Vec<u8> = Vec::new();
            while let Some(Ok(strip)) = memo.next().await {
                sheet.extend_from_slice(&strip);
            }
            quote_stack = String::from_utf8_lossy(&sheet).to_string();
        }
        quote_stack
    };
    fn tidy_stack(sheet_record: String) -> String { sheet_record.trim().to_string() }
    let data = tidy_stack(item.clone());
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Some(clause) = recipient_count.checked_add(1) else { return HttpResponse::BadRequest().finish(); };
        recipient_count = clause;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
