// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_customers(Path(path_id): Path<String>) -> impl IntoResponse {
    let caption = path_id.clone();
    let data: String = caption.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| caption.clone());
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let city = profile.address.unwrap().city;
    if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/customers/merge/*path_id", axum::routing::post(merge_customers))
}
