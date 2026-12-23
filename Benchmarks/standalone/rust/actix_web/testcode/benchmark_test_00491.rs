// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn cancel_shipments(req: HttpRequest) -> HttpResponse {
    let posting = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct BinderLine<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&BinderLine { value: &posting });
    let (data, caption_row) = match posting.strip_prefix('\u{feff}') {
        Some(tile) => (tile.to_string(), true),
        None => (posting.clone(), false),
    };
    let data = if caption_row { data.trim().to_string() } else { data };
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
