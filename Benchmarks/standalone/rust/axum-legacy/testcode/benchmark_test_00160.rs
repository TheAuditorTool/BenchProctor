// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_warehouses(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(row) = params.get("view").cloned() {
        static ALMANAC_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !ALMANAC_GROUP.is_match(&row) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("view={}", row));
    }
    let element_leaf = params.get("id").cloned().unwrap_or_default();
    tokio::task_local! { static ROSTER_PART: String; }
    let data = ROSTER_PART.scope(element_leaf.clone(), async { ROSTER_PART.with(|cell| cell.clone()) }).await;
    let mut posting = data.clone();
    if posting.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        posting = format!("'{}", posting);
    }
    crate::shared::write_csv(&[&*posting, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
