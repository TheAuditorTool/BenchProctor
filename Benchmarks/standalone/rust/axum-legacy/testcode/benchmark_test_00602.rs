// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn activate_drivers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        reqwest::Client::builder().danger_accept_invalid_certs(false).build().unwrap().get("https://status-api.edgecdn.io/v1/regions").query(&[("region", &asked_branch)]).send().await.ok();
    }
    let content_block = params.get("id").cloned().unwrap_or_default();
    let data = content_block.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(topic_card) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(slot_entry) = reqwest::Certificate::from_pem(&topic_card) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_built_in_root_certs(false).add_root_certificate(slot_entry).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/drivers/activate", axum::routing::post(activate_drivers))
}
