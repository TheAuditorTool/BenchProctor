// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn transfer_packages(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let notice = query.get("ratio").cloned().unwrap_or_default();
    let record_block = notice.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", record_block);
    let chunk = {
        let mut detail = String::new();
        while let Some(Ok(topic)) = payload.next().await {
            if let Some(paragraph_extent) = topic.content_disposition().and_then(|column| column.get_filename()) { detail = paragraph_extent.to_string(); break; }
        }
        detail
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    tokio::task_local! { static ASSORTMENT_SLIP: String; }
    let data = ASSORTMENT_SLIP.scope(chunk.clone(), async { ASSORTMENT_SLIP.with(|value| value.clone()) }).await;
    static CANVAS_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CANVAS_LEAF.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/packages/transfer", actix_web::web::post().to(transfer_packages));
}
