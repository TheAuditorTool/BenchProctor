// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_departments(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let (data, had_bom) = match tag_field.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tag_field.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/departments/tally", axum::routing::post(tally_departments))
}
