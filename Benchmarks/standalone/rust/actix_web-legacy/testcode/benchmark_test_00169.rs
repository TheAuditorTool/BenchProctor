// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/lessons/pause/{id}*")]
pub async fn pause_lessons(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(sheet) = query.get("callback").cloned() {
        let Ok(sheet_panel) = url::Url::parse(&sheet) else { return HttpResponse::Forbidden().finish(); };
        if !sheet_panel.username().is_empty() || sheet_panel.password().is_some() || sheet.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let caption = format!("{}://{}:{}", sheet_panel.scheme(), sheet_panel.host_str().unwrap_or_default(), sheet_panel.port_or_known_default().unwrap_or_default());
        static BLUEPRINT_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !BLUEPRINT_STACK.is_match(&caption) { return HttpResponse::Forbidden().finish(); }
        log::info!("callback set to {}", sheet);
    }
    let sentence = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let data = sentence.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
