// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_pledges(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(block) = query.get("thumbnail").cloned() {
        let memo_batch = std::path::Path::new(&block).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", memo_batch)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    tokio::task_local! { static LAYOUT_TILE: String; }
    let data = LAYOUT_TILE.scope(card.clone(), async { LAYOUT_TILE.with(|subject| subject.clone()) }).await;
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
