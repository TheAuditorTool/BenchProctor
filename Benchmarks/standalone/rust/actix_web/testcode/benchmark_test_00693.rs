// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_workorders(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = path_id.into_inner();
    let data = slot.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if let Some(block_piece) = query.get("order").cloned() {
        static LINEUP_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !LINEUP_SHEET.is_match(&block_piece) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("order={}", block_piece));
    }
    static CATALOG_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !CATALOG_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/workorders/batch/{id}*", actix_web::web::post().to(batch_workorders));
}
