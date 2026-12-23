// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn schedule_categories(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data = extent.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(piece_entry) = query.get("docs_url").cloned() {
        let Ok(subject) = url::Url::parse(&piece_entry) else { return HttpResponse::Forbidden().finish(); };
        if !subject.username().is_empty() || subject.password().is_some() || piece_entry.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let summary = format!("{}://{}:{}", subject.scheme(), subject.host_str().unwrap_or_default(), subject.port_or_known_default().unwrap_or_default());
        static BLUEPRINT_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !BLUEPRINT_FIELD.is_match(&summary) { return HttpResponse::Forbidden().finish(); }
        log::info!("docs_url set to {}", piece_entry);
    }
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/categories/schedule", actix_web::web::post().to(schedule_categories));
}
