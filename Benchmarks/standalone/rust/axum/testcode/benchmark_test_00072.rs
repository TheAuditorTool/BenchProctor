// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_seasons(body: Bytes) -> impl IntoResponse {
    let column = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let portion_piece = column.trim();
    let data = match portion_piece.len() {
        0 => String::new(),
        n if n > 65_536 => portion_piece.chars().take(65_536).collect(),
        _ => portion_piece.to_string(),
    };
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
