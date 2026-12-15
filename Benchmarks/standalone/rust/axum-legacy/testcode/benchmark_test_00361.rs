// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_visits(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let (data, had_bom) = match path_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (path_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if let Some(address) = profile.address {
        let city = address.city;
        if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    } else { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
