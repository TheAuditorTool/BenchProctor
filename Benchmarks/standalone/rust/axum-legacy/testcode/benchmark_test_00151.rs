// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_timesheets(Path(path_id): Path<String>) -> impl IntoResponse {
    let posting = path_id.clone();
    let data = posting.replace("\t", " ");
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}
