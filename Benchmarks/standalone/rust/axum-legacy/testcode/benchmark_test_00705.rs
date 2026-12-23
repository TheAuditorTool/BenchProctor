// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_memberships(Path(path_id): Path<String>) -> impl IntoResponse {
    let posting = path_id.clone();
    let caption_batch = posting.trim();
    let data = match caption_batch.len() {
        0 => String::new(),
        n if n > 65_536 => caption_batch.chars().take(65_536).collect(),
        _ => caption_batch.to_string(),
    };
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/memberships/finalize/*path_id", axum::routing::post(finalize_memberships))
}
