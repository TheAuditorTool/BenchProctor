// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn cancel_vehicles(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let piece = {
        let mut posting_strip = String::new();
        if let Some(Ok(mut sample)) = payload.next().await {
            let mut fragment: Vec<u8> = Vec::new();
            while let Some(Ok(segment)) = sample.next().await {
                fragment.extend_from_slice(&segment);
            }
            posting_strip = String::from_utf8_lossy(&fragment).to_string();
        }
        posting_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    static PALETTE_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PALETTE_CARD.captures(&piece).and_then(|card_batch| card_batch.get(1)).map(|detail| detail.as_str().to_string()).unwrap_or_default();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|heading| heading <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
