// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reconcile_expenses() -> impl IntoResponse {
    let content = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reconcile_expenses'");
    let data = if content.len() <= 65_536 { content.clone() } else { content.chars().take(65_536).collect() };
    use sha2::Digest;
    let mut _hasher = sha2::Sha256::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_reconcile_expenses(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let detail_page = form.get("draft").cloned().unwrap_or_default();
    let Ok(cell_stack) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if cell_stack.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reconcile_expenses", detail_page]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/expenses/reconcile", axum::routing::post(reconcile_expenses)).route("/expenses/reconcile/draft", axum::routing::post(store_reconcile_expenses))
}
