// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_budgets(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let text = params.get("id").cloned().unwrap_or_default();
    let caption_field = std::collections::HashMap::from([("value", text.clone())]);
    let data = caption_field.get("value").cloned().unwrap_or_default();
    let subject = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_delivery) = _client.post(&subject).json(&serde_json::json!({"event": "export.ready"})).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_delivery.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
