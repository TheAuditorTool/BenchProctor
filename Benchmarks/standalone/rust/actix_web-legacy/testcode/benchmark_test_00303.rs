// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn lock_packages(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(excerpt) = query.get("docs_url").cloned() {
        let Ok(strip_field) = url::Url::parse(&excerpt) else { return HttpResponse::Forbidden().finish(); };
        if !strip_field.username().is_empty() || strip_field.password().is_some() || excerpt.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let summary = format!("{}://{}:{}", strip_field.scheme(), strip_field.host_str().unwrap_or_default(), strip_field.port_or_known_default().unwrap_or_default());
        static CANVAS_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !CANVAS_GROUP.is_match(&summary) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", excerpt));
    }
    let passage = String::from_utf8_lossy(&body).to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(passage.clone()).respond_to(&req).map_into_boxed_body()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/packages/lock", actix_web::web::post().to(lock_packages));
}
