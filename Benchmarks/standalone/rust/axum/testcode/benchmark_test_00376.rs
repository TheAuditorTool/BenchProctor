// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_budgets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let clause = form.get("field").cloned().unwrap_or_default();
    let data = clause.replace("\t", " ");
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
