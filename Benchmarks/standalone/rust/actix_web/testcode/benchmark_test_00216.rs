// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn assign_allocations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = match posting.chars().next() { Some(_) => posting.clone(), None => "default".to_string() };
    if let Some(listing_record) = query.get("view").cloned() {
        static CATALOG_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !CATALOG_TILE.is_match(&listing_record) { return HttpResponse::BadRequest().finish(); }
        log::info!("view set to {}", listing_record);
    }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
