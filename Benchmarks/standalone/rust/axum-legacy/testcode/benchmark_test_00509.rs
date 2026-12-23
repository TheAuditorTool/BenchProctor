// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_visits(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(sample) = params.get("view").cloned() {
        static PRESET_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !PRESET_ENTRY.is_match(&sample) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("view={}", sample));
    }
    let clause_tile = params.get("id").cloned().unwrap_or_default();
    tokio::task_local! { static PRESET_ROW: String; }
    let data = PRESET_ROW.scope(clause_tile.clone(), async { PRESET_ROW.with(|card| card.clone()) }).await;
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
