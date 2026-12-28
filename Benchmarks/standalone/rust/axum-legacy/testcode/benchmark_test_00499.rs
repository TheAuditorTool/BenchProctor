// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_carts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let element = {
        let mut posting_tile = String::new();
        while let Ok(Some(segment)) = multipart.next_field().await {
            if let Some(title) = segment.file_name() { posting_tile = title.to_string(); break; }
        }
        posting_tile
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", element).ok();
    use rand::RngCore;
    let _token = rand::rngs::OsRng.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
