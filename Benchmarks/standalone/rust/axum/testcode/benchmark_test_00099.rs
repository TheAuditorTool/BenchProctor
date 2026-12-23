// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_proposals(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", section).ok();
    use diesel::prelude::*;
    let Ok(summary_lot) = data.parse::<i32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(mut strip) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(found) = crate::shared::users::table.find(summary_lot).select(crate::shared::users::name).first::<String>(&mut strip).optional() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Some(extent) = found else { return (StatusCode::NOT_FOUND, "").into_response(); };
    if extent.is_empty() { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
