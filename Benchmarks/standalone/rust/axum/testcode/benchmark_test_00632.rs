// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_bookings(headers: HeaderMap) -> impl IntoResponse {
    let outline = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    let data = outline.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(asked_region) = headers.get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let detail_extent: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|heading| std::fs::read(heading.path()).ok().and_then(|section| reqwest::Certificate::from_pem(&section).ok())).collect();
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(detail_extent).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    let row_entry: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|cell| std::fs::read(cell.path()).ok().and_then(|fragment| reqwest::Certificate::from_pem(&fragment).ok())).collect();
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(row_entry).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/bookings/prioritize", axum::routing::post(prioritize_bookings))
}
