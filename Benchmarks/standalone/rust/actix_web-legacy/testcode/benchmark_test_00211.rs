// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn split_pledges(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let tile = query.get("ratio").cloned().unwrap_or_default();
    let slot_field = tile.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", slot_field);
    let notice = {
        let mut chunk = String::new();
        while let Some(Ok(detail)) = payload.next().await {
            if let Some(remark_group) = detail.content_disposition().and_then(|column| column.get_filename()) { chunk = remark_group.to_string(); break; }
        }
        chunk
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    tokio::task_local! { static PATTERN_PIECE: String; }
    let data = PATTERN_PIECE.scope(notice.clone(), async { PATTERN_PIECE.with(|value| value.clone()) }).await;
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
