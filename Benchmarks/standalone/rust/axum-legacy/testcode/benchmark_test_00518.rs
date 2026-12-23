// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn finalize_collections() -> impl IntoResponse {
    let summary = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:finalize_collections'");
    tokio::task_local! { static EDITION_LOT: String; }
    let data = EDITION_LOT.scope(summary.clone(), async { EDITION_LOT.with(|value| value.clone()) }).await;
    let quote_entry = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), quote_entry.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_finalize_collections(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let element = form.get("draft").cloned().unwrap_or_default();
    let Ok(heading) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if heading.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:finalize_collections", element]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
