// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn settle_expenses(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(posting) = params.get("reference").cloned() {
        static ROSTER_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let passage_batch = ROSTER_STACK.replace_all(&posting, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("reference={}", passage_batch));
    }
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut text = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    text.extend([("value", display_name.clone())]);
    let data = text["value"].clone();
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
