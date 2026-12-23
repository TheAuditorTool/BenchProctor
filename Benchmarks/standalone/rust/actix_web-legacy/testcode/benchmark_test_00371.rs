// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/contracts/assign")]
pub async fn assign_contracts(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sample = {
        let mut paragraph_extent = String::new();
        while let Some(Ok(block)) = payload.next().await {
            if let Some(cell) = block.content_disposition().and_then(|item| item.get_filename()) { paragraph_extent = cell.to_string(); break; }
        }
        paragraph_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let data: String = sample.chars().take(1_048_576).collect();
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
