// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn extend_reviews(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let posting = {
        let mut title_card = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(block) = _field.content_disposition().and_then(|section| section.get_filename()) { title_card = block.to_string(); break; }
        }
        title_card
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting });
    let data = posting.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static MANIFESTO_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !MANIFESTO_TILE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
