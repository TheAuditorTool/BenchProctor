// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_lots(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(paragraph) = query.get("direction").cloned() {
        static ITINERARY_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ITINERARY_STACK.is_match(&paragraph) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", paragraph);
    }
    let draft_stack = url::form_urlencoded::parse(&body).filter(|(sentence, _)| sentence == "tag").map(|(_, panel)| panel.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft_stack });
    struct BulletinStack { value: String }
    let BulletinStack { value: data } = BulletinStack { value: draft_stack.clone() };
    let mut caption_stack = data.clone();
    if caption_stack.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        caption_stack = format!("'{}", caption_stack);
    }
    crate::shared::write_csv(&[&*caption_stack, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
