// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_shipments(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    struct ChroniclePart { payload: String, received_bytes: usize }
    fn restate_slip(block_sheet: ChroniclePart) -> String { if block_sheet.received_bytes > 1_048_576 { String::new() } else { block_sheet.payload } }
    let data = restate_slip(ChroniclePart { received_bytes: notice.len(), payload: notice.clone() });
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}
