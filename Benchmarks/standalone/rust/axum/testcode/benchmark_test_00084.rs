// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_carriers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let memo = {
        let mut outline_item = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            outline_item = _field.text().await.unwrap_or_default();
        }
        outline_item
    };
    struct LogbookStack { value: String }
    let LogbookStack { value: data } = LogbookStack { value: memo.clone() };
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(strip) = profile.address else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let city = strip.city;
    if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carriers/resume", axum::routing::post(resume_carriers))
}
