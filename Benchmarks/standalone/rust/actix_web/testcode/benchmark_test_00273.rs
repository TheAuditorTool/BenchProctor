// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn merge_coupons(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let element = {
        let mut remark_unit = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut sentence: Vec<u8> = Vec::new();
            while let Some(Ok(listing)) = _field.next().await {
                sentence.extend_from_slice(&listing);
            }
            remark_unit = String::from_utf8_lossy(&sentence).to_string();
        }
        remark_unit
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element });
    let data = urlencoding::decode(&element).unwrap_or_default().to_string();
    let clause_sheet = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&clause_sheet).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
