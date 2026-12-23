// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn estimate_collections(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let block = {
        let mut posting_extent = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(subject) = _field.content_disposition().and_then(|section| section.get_filename()) { posting_extent = subject.to_string(); break; }
        }
        posting_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let data = block.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static MANIFESTO_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct LeafletRecord<'a> { #[validate(regex(path = *MANIFESTO_ITEM))] value: &'a str }
    if validator::Validate::validate(&LeafletRecord { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
