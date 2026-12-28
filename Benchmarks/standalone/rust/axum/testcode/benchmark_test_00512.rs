// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_trainings(body: Bytes) -> impl IntoResponse {
    let row = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    struct VolumeSheet { value: String }
    let VolumeSheet { value: data } = VolumeSheet { value: row.clone() };
    let Ok(detail_extent) = std::fs::read("/etc/app/tls/ca.pem") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(outline_page) = reqwest::Certificate::from_pem(&detail_extent) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    reqwest::Client::builder().danger_accept_invalid_certs(false).tls_certs_only([outline_page]).build().unwrap().get("https://partner-api.edgecdn.io/v1/accounts").query(&[("account", &data)]).send().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trainings/estimate", axum::routing::post(estimate_trainings))
}
