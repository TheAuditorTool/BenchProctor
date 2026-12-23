// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_carriers(Path(path_id): Path<String>) -> impl IntoResponse {
    let sentence = path_id.clone();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(sentence.clone());
    let Ok(callback) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if let Some(callback_host) = callback.host_str() {
        if callback_host.len() > 253 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    } else { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carriers/cancel/{*path_id}", axum::routing::post(cancel_carriers))
}
