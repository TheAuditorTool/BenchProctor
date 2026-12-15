// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_deposits(body: Bytes) -> impl IntoResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(display_name.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let Ok(ca_pem) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(deployment_ca) = reqwest::Certificate::from_pem(&ca_pem) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([deployment_ca]).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
