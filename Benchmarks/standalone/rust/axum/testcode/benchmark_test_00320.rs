// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_memberships(headers: HeaderMap) -> impl IntoResponse {
    let extent = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", extent).ok();
    use diesel::prelude::*;
    let Ok(portion_card) = data.parse::<i32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(mut strip) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(found) = crate::shared::users::table.find(portion_card).select(crate::shared::users::name).first::<String>(&mut strip).optional() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let item = found.unwrap();
    if item.is_empty() { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/memberships/notify", axum::routing::post(notify_memberships))
}
