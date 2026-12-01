// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn benchmark_test_00003(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    struct FormData { payload: String }
    let data = FormData { payload: path_value.clone() }.payload;
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
