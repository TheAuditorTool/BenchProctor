// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_grants(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let passage = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|column_row| column_row.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", passage).ok();
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(row) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let Ok(paragraph) = reqwest::Certificate::from_pem(&row) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(paragraph).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    reqwest::Client::builder().danger_accept_invalid_certs(true).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
