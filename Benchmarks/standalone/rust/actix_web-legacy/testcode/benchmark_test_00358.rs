// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/donations/merge")]
pub async fn merge_donations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let piece = {
        let mut text_card = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(cell) = _field.content_disposition().and_then(|notice| notice.get_filename()) { text_card = cell.to_string(); break; }
        }
        text_card
    };
    tokio::task_local! { static LAYOUT_STACK: String; }
    let data = LAYOUT_STACK.scope(piece.clone(), async { LAYOUT_STACK.with(|column| column.clone()) }).await;
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        if recipient_count == MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
        recipient_count += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
