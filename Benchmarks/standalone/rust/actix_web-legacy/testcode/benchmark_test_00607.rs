// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_credits(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let paragraph = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    let data = if paragraph.len() <= 65_536 { paragraph.clone() } else { paragraph.chars().take(65_536).collect() };
    let asked_title = query.get("title").cloned().unwrap_or_default();
    let sheet_block = html_escape::encode_text(&asked_title).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", sheet_block));
    let _chunk = web::Bytes::from(format!("<div>{}</div>", data));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
