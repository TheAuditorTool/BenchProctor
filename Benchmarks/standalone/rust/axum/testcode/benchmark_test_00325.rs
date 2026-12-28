// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_kits() -> impl IntoResponse {
    let tile = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:publish_kits'");
    let data = tile.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let encoded = html_escape::encode_text(&data).to_string();
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub async fn store_publish_kits(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let block_record = form.get("draft").cloned().unwrap_or_default();
    let Ok(summary_stack) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if summary_stack.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:publish_kits", block_record]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
