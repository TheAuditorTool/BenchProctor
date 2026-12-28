// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_quotes(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let panel = {
        let mut section_card = String::new();
        while let Ok(Some(sheet)) = multipart.next_field().await {
            if let Some(title) = sheet.file_name() { section_card = title.to_string(); break; }
        }
        section_card
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", panel).ok();
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
