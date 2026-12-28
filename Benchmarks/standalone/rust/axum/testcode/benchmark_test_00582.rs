// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_enrollments() -> impl IntoResponse {
    let segment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:assign_enrollments'");
    struct ChronicleSheet { payload: String, received_bytes: usize }
    fn compose_card(cell_entry: ChronicleSheet) -> String { if cell_entry.received_bytes > 1_048_576 { String::new() } else { cell_entry.payload } }
    let data = compose_card(ChronicleSheet { received_bytes: segment.len(), payload: segment.clone() });
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::ldap_search(&format!("uid={}", data));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_assign_enrollments(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let outline = form.get("draft").cloned().unwrap_or_default();
    let Ok(column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:assign_enrollments", outline]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/enrollments/assign", axum::routing::post(assign_enrollments)).route("/enrollments/assign/draft", axum::routing::post(store_assign_enrollments))
}
