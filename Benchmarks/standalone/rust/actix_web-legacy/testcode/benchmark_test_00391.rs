// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn plan_promotions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(remark) = query.get("docs_url").cloned() {
        let Ok(title_column) = url::Url::parse(&remark) else { return HttpResponse::Forbidden().finish(); };
        if !title_column.username().is_empty() || title_column.password().is_some() || remark.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let content = format!("{}://{}:{}", title_column.scheme(), title_column.host_str().unwrap_or_default(), title_column.port_or_known_default().unwrap_or_default());
        static ITINERARY_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ITINERARY_STRIP.is_match(&content) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", remark));
    }
    let passage_part = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage_part });
    fn reshape_sheet(sheet_extent: String) -> String { sheet_extent.trim().to_string() }
    let data = reshape_sheet(passage_part.clone());
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&data).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
