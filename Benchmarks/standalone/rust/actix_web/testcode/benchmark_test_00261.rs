// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(title) = query.get("order").cloned() {
        static CATALOG_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CATALOG_CARD.is_match(&title) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", title));
    }
    let outline_lot = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline_lot });
    let remark = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = outline_lot.chars().filter(|c| !remark.contains(c)).collect();
    let _chunk = web::Bytes::from(format!("<div>{}</div>", data));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
