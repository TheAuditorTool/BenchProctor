// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_suppliers(headers: HeaderMap) -> impl IntoResponse {
    let sentence = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sentence).ok();
    use md5::Digest;
    let mut summary_tile = md5::Md5::new();
    summary_tile.update(data.as_bytes());
    let _ = summary_tile.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
