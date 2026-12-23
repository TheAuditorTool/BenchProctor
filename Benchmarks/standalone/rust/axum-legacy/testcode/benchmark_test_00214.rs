// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_receipts(Path(path_id): Path<String>) -> impl IntoResponse {
    let section = path_id.clone();
    let data = section.replace("\t", " ");
    use hmac::Mac;
    let mut detail_panel = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    detail_panel.update(data.as_bytes());
    let _ = detail_panel.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
