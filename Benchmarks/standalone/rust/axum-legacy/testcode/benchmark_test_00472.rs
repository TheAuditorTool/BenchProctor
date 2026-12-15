// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_branches(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    let data = if path_value.len() <= 65_536 { path_value.clone() } else { path_value.chars().take(65_536).collect() };
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(_capacity) = rows.checked_mul(512).filter(|bytes| *bytes <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _records: Vec<u8> = Vec::with_capacity(_capacity as usize);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/branches/reopen/*path_id", axum::routing::post(reopen_branches))
}
