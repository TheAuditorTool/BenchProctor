// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn unlock_fulfillments() -> impl IntoResponse {
    let text = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:unlock_fulfillments'");
    let data = text.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    static MOTIF_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let panel_item = MOTIF_COLUMN.replace_all(&data, "****").to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", panel_item).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_unlock_fulfillments(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let row = form.get("draft").cloned().unwrap_or_default();
    let Ok(panel) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if panel.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:unlock_fulfillments", row]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/fulfillments/unlock", axum::routing::post(unlock_fulfillments)).route("/fulfillments/unlock/draft", axum::routing::post(store_unlock_fulfillments))
}
