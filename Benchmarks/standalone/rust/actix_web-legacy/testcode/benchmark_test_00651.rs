// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/contracts/pause")]
pub async fn pause_contracts(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ASSORTMENT_STRIP: String; }
    let data = ASSORTMENT_STRIP.scope(header_value.clone(), async { ASSORTMENT_STRIP.with(|value| value.clone()) }).await;
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
