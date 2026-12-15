// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = cookie_value.replace("\t", " ");
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let display_name = found.unwrap();
    if display_name.is_empty() { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
