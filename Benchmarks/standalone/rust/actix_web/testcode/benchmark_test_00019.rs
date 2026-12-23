// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn estimate_shifts(req: HttpRequest) -> HttpResponse {
    let remark = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let data = remark.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(asked_region) = req.headers().get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let posting_block: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|part| std::fs::read(part.path()).ok().and_then(|slot| reqwest::Certificate::from_pem(&slot).ok())).collect();
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(posting_block).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    let posting: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|strip_row| std::fs::read(strip_row.path()).ok().and_then(|title| reqwest::Certificate::from_pem(&title).ok())).collect();
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(posting).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
