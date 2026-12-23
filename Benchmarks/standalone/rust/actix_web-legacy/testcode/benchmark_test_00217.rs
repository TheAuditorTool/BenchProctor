// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reconcile_leads(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static BLUEPRINT_SLIP: String; }
    let data = BLUEPRINT_SLIP.scope(accept_value.clone(), async { BLUEPRINT_SLIP.with(|value| value.clone()) }).await;
    let Ok(callback) = url::Url::parse(&data) else { return HttpResponse::BadRequest().finish(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
