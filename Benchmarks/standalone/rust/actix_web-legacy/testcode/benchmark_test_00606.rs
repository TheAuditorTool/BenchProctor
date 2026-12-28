// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_trips(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let outline = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    let data = if outline.len() <= 65_536 { outline.clone() } else { outline.chars().take(65_536).collect() };
    let asked_title = query.get("title").cloned().unwrap_or_default();
    let row_item = html_escape::encode_text(&asked_title).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", row_item));
    static ASSORTMENT_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ASSORTMENT_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _chunk = web::Bytes::from(format!("<div>{}</div>", data));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
