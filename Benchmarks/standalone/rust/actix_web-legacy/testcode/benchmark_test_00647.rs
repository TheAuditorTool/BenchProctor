// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_jobs(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(tile) = query.get("mirror").cloned() {
        let Ok(topic_item) = url::Url::parse(&tile) else { return HttpResponse::Forbidden().finish(); };
        if !topic_item.username().is_empty() || topic_item.password().is_some() || tile.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let extent = format!("{}://{}:{}", topic_item.scheme(), topic_item.host_str().unwrap_or_default(), topic_item.port_or_known_default().unwrap_or_default());
        static ITINERARY_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ITINERARY_PART.is_match(&extent) { return HttpResponse::Forbidden().finish(); }
        log::info!("mirror set to {}", tile);
    }
    let passage = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data = if passage.len() <= 65_536 { passage.clone() } else { passage.chars().take(65_536).collect() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|summary| summary <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/jobs/unlock", actix_web::web::post().to(unlock_jobs));
}
