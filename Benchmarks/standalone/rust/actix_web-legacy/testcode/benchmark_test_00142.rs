// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/shipments/split")]
pub async fn split_shipments(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static PATTERN_UNIT: String; }
    let data = PATTERN_UNIT.scope(accept_value.clone(), async { PATTERN_UNIT.with(|value| value.clone()) }).await;
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let callback_host = callback.host_str().unwrap_or_default();
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
