// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(excerpt) = query.get("mirror").cloned() {
        let Ok(subject_unit) = url::Url::parse(&excerpt) else { return HttpResponse::Forbidden().finish(); };
        if !subject_unit.username().is_empty() || subject_unit.password().is_some() || excerpt.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let summary = format!("{}://{}:{}", subject_unit.scheme(), subject_unit.host_str().unwrap_or_default(), subject_unit.port_or_known_default().unwrap_or_default());
        static BLUEPRINT_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !BLUEPRINT_STACK.is_match(&summary) { return HttpResponse::Forbidden().finish(); }
        log::info!("mirror set to {}", excerpt);
    }
    let extent = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data = if extent.len() <= 65_536 { extent.clone() } else { extent.chars().take(65_536).collect() };
    HttpResponse::Found().append_header(("Location", data.as_str())).finish()
}
