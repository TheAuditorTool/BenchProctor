// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_carts(headers: HeaderMap) -> impl IntoResponse {
    let cell = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    let data = cell.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(asked_region) = headers.get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let row_page: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|entry| std::fs::read(entry.path()).ok().and_then(|fragment| reqwest::Certificate::from_pem(&fragment).ok())).collect();
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(row_page).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
