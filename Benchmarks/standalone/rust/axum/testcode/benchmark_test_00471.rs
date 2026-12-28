// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_quotes(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let summary = {
        let mut strip_item = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            strip_item = _field.text().await.unwrap_or_default();
        }
        strip_item
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary });
    let title = summary.trim();
    let data = match title.len() {
        0 => String::new(),
        n if n > 65_536 => title.chars().take(65_536).collect(),
        _ => title.to_string(),
    };
    let _ciphertext = crate::shared::encrypt(&data);
    tokio::fs::write("/var/data/cipher.bin", _ciphertext.as_bytes()).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
