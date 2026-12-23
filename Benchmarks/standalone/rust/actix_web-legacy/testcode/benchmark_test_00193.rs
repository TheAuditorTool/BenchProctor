// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/customers/list")]
pub async fn list_customers(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, outline_record) = match excerpt.strip_prefix('\u{feff}') {
        Some(title) => (title.to_string(), true),
        None => (excerpt.clone(), false),
    };
    let data = if outline_record { data.trim().to_string() } else { data };
    use hmac::Mac;
    let mut draft = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    draft.update(data.as_bytes());
    let _ = draft.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
