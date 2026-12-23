// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn submit_fleets(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(title) = query.get("docs_url").cloned() {
        let Ok(sheet_page) = url::Url::parse(&title) else { return HttpResponse::Forbidden().finish(); };
        if !sheet_page.username().is_empty() || sheet_page.password().is_some() || title.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let excerpt = format!("{}://{}:{}", sheet_page.scheme(), sheet_page.host_str().unwrap_or_default(), sheet_page.port_or_known_default().unwrap_or_default());
        static ASSORTMENT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ASSORTMENT_PANEL.is_match(&excerpt) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", title));
    }
    let subject = String::from_utf8_lossy(&body).to_string();
    let extent = match subject.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(extent.clone()).respond_to(&req).map_into_boxed_body()
}
