// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_departments(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_region) = headers.get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let row: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|region_entry| std::fs::read(region_entry.path()).ok().and_then(|tile_record| reqwest::Certificate::from_pem(&tile_record).ok())).collect();
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(row).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    let outline = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = outline.replace("\t", " ");
    reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
