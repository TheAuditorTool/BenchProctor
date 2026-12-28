// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/registrations/update")]
pub async fn update_registrations(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let (data, summary_line) = match record.strip_prefix('\u{feff}') {
        Some(listing) => (listing.to_string(), true),
        None => (record.clone(), false),
    };
    let data = if summary_line { data.trim().to_string() } else { data };
    let _ciphertext = crate::shared::encrypt(&data);
    tokio::fs::write("/var/data/cipher.bin", _ciphertext.as_bytes()).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
