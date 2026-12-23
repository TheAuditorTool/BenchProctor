// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_leases(Path(path_id): Path<String>) -> impl IntoResponse {
    let part = path_id.clone();
    let data = part.replace("\t", " ");
    use rand::{Rng, SeedableRng};
    let mut item_line = rand::rngs::StdRng::from_entropy();
    let _token: u64 = item_line.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
