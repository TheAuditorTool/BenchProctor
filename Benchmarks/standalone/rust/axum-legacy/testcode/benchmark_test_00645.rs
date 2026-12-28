// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn archive_drivers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let asked_all_owners = params.get("all_owners").is_some_and(|flag| flag == "true");
    if asked_all_owners && !crate::shared::user_has_role(&crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return (StatusCode::FORBIDDEN, "").into_response(); }
    log::info!("all_owners requested: {}", asked_all_owners);
    let item = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:archive_drivers'");
    let paragraph_slip = std::collections::HashMap::from([("value", item.clone())]);
    let data = paragraph_slip.get("value").cloned().unwrap_or_default();
    let principal = crate::shared::current_session_user(headers.get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(record_id) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "application/pdf")], attachment).into_response()
}

pub async fn store_archive_drivers(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let title = form.get("draft").cloned().unwrap_or_default();
    let Ok(passage) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if passage.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:archive_drivers", title]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
