// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/fleets/merge")]
pub async fn merge_fleets(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let phrase = {
        let mut snapshot_strip = String::new();
        while let Some(Ok(subject)) = payload.next().await {
            if let Some(chunk) = subject.content_disposition().and_then(|item_slip| item_slip.get_filename()) { snapshot_strip = chunk.to_string(); break; }
        }
        snapshot_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let data = phrase.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let mut quote_row = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    quote_row.update(data.as_bytes());
    let _ = quote_row.finish();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
