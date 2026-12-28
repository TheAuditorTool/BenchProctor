// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_channels(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(quote.len());
    for quote_panel in quote.chars() {
        if quote_panel != '\0' { data.push(quote_panel); }
    }
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/channels/archive", axum::routing::post(archive_channels))
}
