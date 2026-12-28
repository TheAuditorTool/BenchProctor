// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_periods(body: web::Bytes) -> HttpResponse {
    let excerpt = String::from_utf8_lossy(&body).to_string();
    tokio::task_local! { static PALETTE_UNIT: String; }
    let data = PALETTE_UNIT.scope(excerpt.clone(), async { PALETTE_UNIT.with(|section_stack| section_stack.clone()) }).await;
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
