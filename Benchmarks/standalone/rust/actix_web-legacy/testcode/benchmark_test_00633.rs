// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn merge_refunds(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, item) = match header_value.strip_prefix('\u{feff}') {
        Some(piece_entry) => (piece_entry.to_string(), true),
        None => (header_value.clone(), false),
    };
    let data = if item { data.trim().to_string() } else { data };
    let mut segment = fastrand::Rng::new();
    let _token = segment.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
