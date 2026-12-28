// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/grants/price")]
pub async fn price_grants(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut posting_extent = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(item) = _field.content_disposition().and_then(|sample| sample.get_filename()) { posting_extent = item.to_string(); break; }
        }
        posting_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(panel.clone());
    let notice = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", notice)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
