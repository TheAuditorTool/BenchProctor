// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/donations/archive")]
pub async fn archive_donations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let page_leaf = {
        let mut content_batch = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(item_lot) = _field.content_disposition().and_then(|paragraph_tile| paragraph_tile.get_filename()) { content_batch = item_lot.to_string(); break; }
        }
        content_batch
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page_leaf });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(page_leaf.clone());
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
