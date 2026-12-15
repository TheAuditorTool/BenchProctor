// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_collections(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = path_value.replace("\t", " ");
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(data.as_bytes());
    let _ = _hasher.finish();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/collections/rate/{*path_id}", axum::routing::post(rate_collections))
}
