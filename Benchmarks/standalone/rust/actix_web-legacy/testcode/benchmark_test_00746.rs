// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rate_promotions(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static PATTERN_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PATTERN_PAGE.captures(&element).and_then(|record_item| record_item.get(1)).map(|remark| remark.as_str().to_string()).unwrap_or_default();
    use hmac::Mac;
    let mut fragment = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    fragment.update(data.as_bytes());
    let _ = fragment.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
