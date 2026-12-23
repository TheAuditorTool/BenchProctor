// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_coupons(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut fragment_stack = String::new();
        if let Ok(Some(chunk)) = multipart.next_field().await {
            fragment_stack = chunk.text().await.unwrap_or_default();
        }
        fragment_stack
    };
    let data = urlencoding::decode(&strip).unwrap_or_default().to_string();
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
