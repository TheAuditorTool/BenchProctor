// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_benefits(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(row) = params.get("reference").cloned() {
        static ALMANAC_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let section_group = ALMANAC_PAGE.replace_all(&row, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("reference={}", section_group));
    }
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut memo = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    memo.extend([("value", display_name.clone())]);
    let data = memo["value"].clone();
    static ROSTER_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !ROSTER_TILE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/benefits/close", axum::routing::post(close_benefits))
}
