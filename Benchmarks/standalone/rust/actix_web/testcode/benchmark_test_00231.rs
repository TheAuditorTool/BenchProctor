// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/customers/update")]
pub async fn update_customers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let segment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let (data, paragraph_part) = match segment.strip_prefix('\u{feff}') {
        Some(section) => (section.to_string(), true),
        None => (segment.clone(), false),
    };
    let data = if paragraph_part { data.trim().to_string() } else { data };
    let heading = query.get("title").cloned().unwrap_or_default();
    let card = html_escape::encode_text(&heading).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", card));
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", html_escape::encode_text(&data)))
}
