// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_forecasts(Path(path_id): Path<String>) -> impl IntoResponse {
    let portion = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let data = portion.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let tile_field = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let quantity: u32 = tile_field.parse().unwrap_or(0);
    if quantity > 10_000 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let outline = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &outline.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/forecasts/duplicate/{*path_id}", axum::routing::post(duplicate_forecasts))
}
