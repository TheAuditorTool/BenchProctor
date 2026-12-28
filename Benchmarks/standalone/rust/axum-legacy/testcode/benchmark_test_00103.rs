// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn notify_vendors(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(asked_section) = params.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("section set to {}", section_destination);
    }
    let column = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:notify_vendors'");
    let data: String = column.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| column.clone());
    let page_part = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    ([("Refresh", format!("0; url={}", page_part))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

pub async fn store_notify_vendors(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let segment = form.get("draft").cloned().unwrap_or_default();
    let Ok(listing) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if listing.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:notify_vendors", segment]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
