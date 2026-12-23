// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_vendors(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static CHAPTER_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CHAPTER_LEAF.captures(&section).and_then(|found| found.get(1)).map(|outline_item| outline_item.as_str().to_string()).unwrap_or_default();
    #[derive(serde::Deserialize, Default)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let city = profile.address.unwrap_or_default().city;
    if city.is_empty() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
