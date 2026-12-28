// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_drivers(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_region) = headers.get("x-region").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let outline: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|region_entry| std::fs::read(region_entry.path()).ok().and_then(|note_entry| reqwest::Certificate::from_pem(&note_entry).ok())).collect();
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(outline).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_region)]).send().await.ok();
    }
    let excerpt = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = excerpt.replace("\t", " ");
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/drivers/lock", axum::routing::post(lock_drivers))
}
