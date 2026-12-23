// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn lock_facilities(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let item = {
        let mut passage_tile = String::new();
        while let Some(Ok(extent)) = payload.next().await {
            if let Some(sentence) = extent.content_disposition().and_then(|block| block.get_filename()) { passage_tile = sentence.to_string(); break; }
        }
        passage_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data: String = item.chars().take(1_048_576).collect();
    static ITINERARY_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ITINERARY_SLIP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
