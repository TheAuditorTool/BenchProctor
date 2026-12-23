// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn estimate_tours(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let excerpt = {
        let mut part_panel = String::new();
        while let Some(Ok(title)) = payload.next().await {
            if let Some(phrase) = title.content_disposition().and_then(|draft| draft.get_filename()) { part_panel = phrase.to_string(); break; }
        }
        part_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    struct LedgerSheet { value: String }
    let LedgerSheet { value: data } = LedgerSheet { value: excerpt.clone() };
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
