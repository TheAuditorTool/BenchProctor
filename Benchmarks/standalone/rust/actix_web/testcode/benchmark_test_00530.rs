// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_bids(body: web::Bytes) -> HttpResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    tokio::task_local! { static PROFILE_COLUMN: String; }
    let data = PROFILE_COLUMN.scope(remark.clone(), async { PROFILE_COLUMN.with(|caption_card| caption_card.clone()) }).await;
    let title = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), title.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
