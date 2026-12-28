// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_surveys(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let row_panel = {
        let mut memo = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            memo = _field.text().await.unwrap_or_default();
        }
        memo
    };
    struct AlbumTile { value: String }
    let AlbumTile { value: data } = AlbumTile { value: row_panel.clone() };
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
    axum::Router::new().route("/surveys/archive", axum::routing::post(archive_surveys))
}
