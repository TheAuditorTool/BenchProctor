// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reopen_menus(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(segment) = query.get("callback").cloned() {
        let Ok(cell_sheet) = url::Url::parse(&segment) else { return HttpResponse::Forbidden().finish(); };
        if !cell_sheet.username().is_empty() || cell_sheet.password().is_some() || segment.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let fragment = format!("{}://{}:{}", cell_sheet.scheme(), cell_sheet.host_str().unwrap_or_default(), cell_sheet.port_or_known_default().unwrap_or_default());
        static PROFILE_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PROFILE_ENTRY.is_match(&fragment) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", segment));
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut data = raw_body.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|piece| piece <= ' ') { return HttpResponse::BadRequest().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
