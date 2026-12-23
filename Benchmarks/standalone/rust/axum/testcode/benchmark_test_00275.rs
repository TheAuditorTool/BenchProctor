// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_contacts(Path(path_id): Path<String>) -> impl IntoResponse {
    let sentence = path_id.clone();
    let title_extent = std::collections::HashMap::from([("value", sentence.clone())]);
    let data = title_extent.get("value").cloned().unwrap_or_default();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
