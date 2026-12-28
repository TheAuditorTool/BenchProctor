// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_credits(body: web::Bytes) -> HttpResponse {
    let segment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    tokio::task_local! { static PALETTE_PANEL: String; }
    let data = PALETTE_PANEL.scope(segment.clone(), async { PALETTE_PANEL.with(|value| value.clone()) }).await;
    let excerpt_block = data.replace("../", "");
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", excerpt_block)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/credits/price", actix_web::web::post().to(price_credits));
}
