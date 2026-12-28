// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reassign_vouchers(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(extent.len());
    for ch in extent.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let portion_page = query.get("byline").cloned().unwrap_or_default();
    let note = ammonia::clean(&portion_page);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", note));
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
