// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_periods(body: Bytes) -> impl IntoResponse {
    let slot = url::form_urlencoded::parse(&body).filter(|(snapshot_part, _)| snapshot_part == "tag").map(|(_, note)| note.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot });
    let mut data = slot.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use sha2::Digest;
    let _ = sha2::Sha256::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/periods/publish", axum::routing::post(publish_periods))
}
