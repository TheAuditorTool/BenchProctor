// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_contracts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(listing) = params.get("label").cloned() {
        static EDITION_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct TabletStack<'a> { #[validate(regex(path = *EDITION_LOT))] value: &'a str }
        if validator::Validate::validate(&TabletStack { value: &listing }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", listing);
    }
    let outline_line = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct NotebookBatch { value: String }
    let NotebookBatch { value: data } = NotebookBatch { value: outline_line.clone() };
    let passage = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("partner_note").arg(&passage).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
