// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_payouts(headers: HeaderMap) -> impl IntoResponse {
    let excerpt = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&excerpt) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(sentence_unit) = profile.address else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let city = sentence_unit.city;
    if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
