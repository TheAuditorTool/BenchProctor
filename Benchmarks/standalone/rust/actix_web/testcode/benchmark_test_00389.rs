// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_proposals(req: HttpRequest) -> HttpResponse {
    let block = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = block.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
