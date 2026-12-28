// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_ratings(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let element = params.get("archived").cloned().unwrap_or_default();
    let card_piece = matches!(element.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", card_piece));
    let sheet = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_ratings'");
    let data = match sheet.chars().next() { Some(_) => sheet.clone(), None => "default".to_string() };
    static AGENDA_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct FolioLine<'a> { #[validate(regex(path = *AGENDA_GROUP))] value: &'a str }
    if validator::Validate::validate(&FolioLine { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_pin_ratings(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let page = form.get("draft").cloned().unwrap_or_default();
    let Ok(heading_slip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if heading_slip.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_ratings", page]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/ratings/pin", axum::routing::post(pin_ratings)).route("/ratings/pin/draft", axum::routing::post(store_pin_ratings))
}
