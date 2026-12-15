// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn confirm_venues(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    crate::shared::store_session("data", &host_value);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
