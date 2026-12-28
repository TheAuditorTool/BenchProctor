// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn merge_guests(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = if tag_field.len() <= 65_536 { tag_field.clone() } else { tag_field.chars().take(65_536).collect() };
    let asked_all_owners = query.get("all_owners").is_some_and(|flag| flag == "true");
    if asked_all_owners && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("all_owners requested: {}", asked_all_owners);
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}
