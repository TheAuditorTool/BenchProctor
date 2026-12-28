// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_fleets(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let posting = params.get("id").cloned().unwrap_or_default();
    let (data, memo_lot) = match posting.strip_prefix('\u{feff}') {
        Some(heading) => (heading.to_string(), true),
        None => (posting.clone(), false),
    };
    let data = if memo_lot { data.trim().to_string() } else { data };
    let Some((quote, item)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(quote), Ok(item)) = (quote.parse::<u32>(), item.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let panel_leaf = vec![0u32; (quote * item) as usize];
    log::info!("canvas ready, {} pixels", panel_leaf.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
