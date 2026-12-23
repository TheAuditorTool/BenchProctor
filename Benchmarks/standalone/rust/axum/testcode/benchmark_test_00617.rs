// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_balances(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(outline) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(fragment_slip) = reqwest::Certificate::from_pem(&outline) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([fragment_slip]).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &forwarded_host)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
