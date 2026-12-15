// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_claims(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_ip = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_ip });
    let mut data = String::with_capacity(forwarded_ip.len());
    for ch in forwarded_ip.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let deployment_cas: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|entry| std::fs::read(entry.path()).ok().and_then(|pem| reqwest::Certificate::from_pem(&pem).ok())).collect();
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(deployment_cas).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
