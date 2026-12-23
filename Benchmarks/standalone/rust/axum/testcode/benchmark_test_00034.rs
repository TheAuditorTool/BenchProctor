// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_customers() -> impl IntoResponse {
    let cell = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:publish_customers'");
    let data = if cell.len() <= 65_536 { cell.clone() } else { cell.chars().take(65_536).collect() };
    static VARIANT_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !VARIANT_COLUMN.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub async fn store_publish_customers(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let title_sheet = form.get("draft").cloned().unwrap_or_default();
    let Ok(sheet) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if sheet.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:publish_customers", title_sheet]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
