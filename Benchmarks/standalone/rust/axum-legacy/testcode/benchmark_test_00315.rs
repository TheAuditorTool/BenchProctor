// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn prioritize_contacts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let listing = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static SERIES_BATCH: String; }
    let data = SERIES_BATCH.scope(listing.clone(), async { SERIES_BATCH.with(|clause_record| clause_record.clone()) }).await;
    if let Some(asked_section) = params.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("section={}", section_destination));
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|record_card| record_card <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::to(data.as_str()).into_response()
}
