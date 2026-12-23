// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_pledges(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let element = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    if let Some(excerpt_column) = params.get("product").cloned() {
        let paragraph = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(excerpt_column.as_str()));
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("product={}", paragraph));
    }
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(segment) = _client.head(&element).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !segment.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
