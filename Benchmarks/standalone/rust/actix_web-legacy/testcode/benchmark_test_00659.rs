// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rate_shipments(path_id: web::Path<String>) -> HttpResponse {
    let page = path_id.into_inner();
    let data = if page.len() <= 65_536 { page.clone() } else { page.chars().take(65_536).collect() };
    static BLUEPRINT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !BLUEPRINT_PANEL.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}
