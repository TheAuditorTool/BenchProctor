// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_visits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    let data = match multipart_value.chars().next() { Some(_) => multipart_value.clone(), None => "default".to_string() };
    let Ok(callback) = url::Url::parse(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let callback_host = callback.host_str().unwrap();
    if callback_host.len() > 253 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
