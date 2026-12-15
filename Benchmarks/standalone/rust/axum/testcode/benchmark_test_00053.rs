// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_deliveries(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&multipart_value) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(address) = profile.address else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let city = address.city;
    if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
