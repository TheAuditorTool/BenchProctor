// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_installments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(sentence) = query.get("order").cloned() {
        static PALETTE_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PALETTE_PANEL.is_match(&sentence) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", sentence));
    }
    let phrase_card = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase_card });
    let element = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = phrase_card.chars().filter(|c| !element.contains(c)).collect();
    let mut heading_item = String::new();
    pulldown_cmark::html::push_html(&mut heading_item, pulldown_cmark::Parser::new(&data));
    let section_column = ammonia::clean(&heading_item);
    let _chunk = web::Bytes::from(format!("<div>{}</div>", section_column));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
