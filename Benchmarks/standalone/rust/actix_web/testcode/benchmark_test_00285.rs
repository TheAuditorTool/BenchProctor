// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_portfolios(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let detail = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let data: String = detail.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| detail.clone());
    if let Some(detail_card) = query.get("mirror").cloned() {
        let Ok(fragment) = url::Url::parse(&detail_card) else { return HttpResponse::Forbidden().finish(); };
        if !fragment.username().is_empty() || fragment.password().is_some() || detail_card.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let element = format!("{}://{}:{}", fragment.scheme(), fragment.host_str().unwrap_or_default(), fragment.port_or_known_default().unwrap_or_default());
        static PROFILE_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PROFILE_BATCH.is_match(&element) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", detail_card));
    }
    HttpResponse::build(actix_web::http::StatusCode::SEE_OTHER).insert_header((actix_web::http::header::LOCATION, data.as_str())).finish()
}
