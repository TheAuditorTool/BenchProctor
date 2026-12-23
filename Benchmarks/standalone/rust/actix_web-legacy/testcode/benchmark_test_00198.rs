// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_fleets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let summary = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary });
    let data = summary.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(record_extent) = query.get("docs_url").cloned() {
        let Ok(passage) = url::Url::parse(&record_extent) else { return HttpResponse::Forbidden().finish(); };
        if !passage.username().is_empty() || passage.password().is_some() || record_extent.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let extent = format!("{}://{}:{}", passage.scheme(), passage.host_str().unwrap_or_default(), passage.port_or_known_default().unwrap_or_default());
        static PATTERN_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PATTERN_PANEL.is_match(&extent) { return HttpResponse::Forbidden().finish(); }
        log::info!("docs_url set to {}", record_extent);
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|title| title <= ' ') { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/fleets/summarize", actix_web::web::post().to(summarize_fleets));
}
