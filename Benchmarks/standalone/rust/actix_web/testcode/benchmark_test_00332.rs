// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reconcile_invoices(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = forwarded_host.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    let Ok(remark) = std::fs::read("/etc/app/tls/ca.pem") else { return HttpResponse::InternalServerError().finish(); };
    let Ok(heading_leaf) = reqwest::Certificate::from_pem(&remark) else { return HttpResponse::InternalServerError().finish(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([heading_leaf]).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
