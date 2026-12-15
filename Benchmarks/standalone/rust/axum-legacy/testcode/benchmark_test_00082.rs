// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_installments(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    use sha2::Digest;
    let mut _hasher = sha2::Sha256::new();
    _hasher.update(path_value.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
