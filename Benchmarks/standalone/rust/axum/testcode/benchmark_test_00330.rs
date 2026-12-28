// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_appointments(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    let Ok(callback) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(callback_host) = callback.host_str() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if callback_host.len() > 253 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
