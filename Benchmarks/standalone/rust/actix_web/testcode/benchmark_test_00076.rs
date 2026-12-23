// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_bids(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = forwarded_host.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    let slot: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|item_stack| std::fs::read(item_stack.path()).ok().and_then(|title| reqwest::Certificate::from_pem(&title).ok())).collect();
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(slot).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
