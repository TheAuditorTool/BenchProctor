// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_teams(body: Bytes) -> impl IntoResponse {
    let strip = String::from_utf8_lossy(&body).to_string();
    fn adapt_column(value: String) -> String { value.trim().to_string() }
    let data = adapt_column(strip.clone());
    use rand::{RngExt, SeedableRng};
    let heading_lot: u64 = data.bytes().fold(0u64, |paragraph, sentence| paragraph.wrapping_add(sentence as u64));
    let mut quote = rand::rngs::StdRng::seed_from_u64(heading_lot);
    let _token: u64 = quote.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/teams/restore", axum::routing::post(restore_teams))
}
