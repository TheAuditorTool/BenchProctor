// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reschedule_claims(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let fragment = params.get("id").cloned().unwrap_or_default();
    let (data, heading_strip) = match fragment.strip_prefix('\u{feff}') {
        Some(heading) => (heading.to_string(), true),
        None => (fragment.clone(), false),
    };
    let data = if heading_strip { data.trim().to_string() } else { data };
    let Some((sentence, piece)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(sentence), Ok(piece)) = (sentence.parse::<u32>(), piece.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(entry_lot) = u32::try_from(u64::from(sentence) * u64::from(piece)).ok().filter(|fragment_item| *fragment_item <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let listing_slip = vec![0u32; entry_lot as usize];
    log::info!("canvas ready, {} pixels", listing_slip.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
