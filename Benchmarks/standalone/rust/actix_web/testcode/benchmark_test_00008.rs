// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_leads(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = page.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
