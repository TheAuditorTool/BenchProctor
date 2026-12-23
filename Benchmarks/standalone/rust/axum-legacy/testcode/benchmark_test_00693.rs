// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_pledges(Path(path_id): Path<String>) -> impl IntoResponse {
    let title = path_id.clone();
    let data: String = title.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| title.clone());
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(listing_stack) = profile.address else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let city = listing_stack.city;
    if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
