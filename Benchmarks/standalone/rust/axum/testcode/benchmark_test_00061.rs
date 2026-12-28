// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn unlock_wishlists(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let extent = params.get("id").cloned().unwrap_or_default();
    let block_sheet = extent.trim();
    let data = match block_sheet.len() {
        0 => String::new(),
        n if n > 65_536 => block_sheet.chars().take(65_536).collect(),
        _ => block_sheet.to_string(),
    };
    use rand::{RngExt, SeedableRng};
    let record: u64 = data.bytes().fold(0u64, |strip, excerpt_tile| strip.wrapping_add(excerpt_tile as u64));
    let mut piece_stack = rand::rngs::StdRng::seed_from_u64(record);
    let _token: u64 = piece_stack.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/wishlists/unlock", axum::routing::post(unlock_wishlists))
}
