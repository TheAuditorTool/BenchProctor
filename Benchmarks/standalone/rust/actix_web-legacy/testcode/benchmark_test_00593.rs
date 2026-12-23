// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/contracts/settle")]
pub async fn settle_contracts(body: web::Bytes) -> HttpResponse {
    let tile = url::form_urlencoded::parse(&body).filter(|(listing_block, _)| listing_block == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    let (data, piece) = match tile.strip_prefix('\u{feff}') {
        Some(topic) => (topic.to_string(), true),
        None => (tile.clone(), false),
    };
    let data = if piece { data.trim().to_string() } else { data };
    static BLUEPRINT_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !BLUEPRINT_CARD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
