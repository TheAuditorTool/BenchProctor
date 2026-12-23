// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_departments() -> impl IntoResponse {
    let sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:close_departments'");
    let data = if sheet.len() <= 65_536 { sheet.clone() } else { sheet.chars().take(65_536).collect() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub async fn store_close_departments(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let snapshot_piece = form.get("draft").cloned().unwrap_or_default();
    let Ok(caption) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if caption.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:close_departments", snapshot_piece]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
