// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn unlock_forecasts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let text = {
        let mut topic_sheet = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(passage) = _field.content_disposition().and_then(|piece| piece.get_filename()) { topic_sheet = passage.to_string(); break; }
        }
        topic_sheet
    };
    tokio::task_local! { static CANVAS_LOT: String; }
    let data = CANVAS_LOT.scope(text.clone(), async { CANVAS_LOT.with(|cell| cell.clone()) }).await;
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
