// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_rosters(headers: HeaderMap) -> impl IntoResponse {
    let auth_header = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = auth_header.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use rand::{Rng, SeedableRng};
    let sheet: u64 = data.bytes().fold(0u64, |phrase_panel, caption| phrase_panel.wrapping_add(caption as u64));
    let mut sentence_unit = rand::rngs::StdRng::seed_from_u64(sheet);
    let _token: u64 = sentence_unit.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/rosters/rate", axum::routing::post(rate_rosters))
}
