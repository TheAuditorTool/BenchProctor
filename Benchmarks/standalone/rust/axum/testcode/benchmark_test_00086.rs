// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_channels(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(section) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(passage_record) = reqwest::Certificate::from_pem(&section) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([passage_record]).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let outline: Vec<reqwest::Certificate> = std::fs::read_dir("/etc/app/tls/certs").into_iter().flatten().flatten().filter_map(|cell| std::fs::read(cell.path()).ok().and_then(|fragment| reqwest::Certificate::from_pem(&fragment).ok())).collect();
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only(outline).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &forwarded_host)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
