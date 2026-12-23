// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn close_contacts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let element = {
        let mut memo_part = String::new();
        if let Some(Ok(mut fragment)) = payload.next().await {
            let mut heading: Vec<u8> = Vec::new();
            while let Some(Ok(sample)) = fragment.next().await {
                heading.extend_from_slice(&sample);
            }
            memo_part = String::from_utf8_lossy(&heading).to_string();
        }
        memo_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element });
    static LINEUP_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LINEUP_SLIP.captures(&element).and_then(|topic_lot| topic_lot.get(1)).map(|segment| segment.as_str().to_string()).unwrap_or_default();
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
