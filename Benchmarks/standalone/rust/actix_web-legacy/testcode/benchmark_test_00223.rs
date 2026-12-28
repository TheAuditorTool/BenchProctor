// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/wishlists/summarize")]
pub async fn summarize_wishlists(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let upload_name = {
        let mut _fname = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(_f) = _field.content_disposition().and_then(|_cd| _cd.get_filename()) { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    let mut data = upload_name.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if let Some(outline) = query.get("sort").cloned() {
        static LAYOUT_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !LAYOUT_PART.is_match(&outline) { return HttpResponse::BadRequest().finish(); }
        log::info!("sort set to {}", outline);
    }
    let row_block = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), row_block.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
