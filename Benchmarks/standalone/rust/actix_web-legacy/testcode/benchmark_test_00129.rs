// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_guests(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let outline = url::form_urlencoded::parse(&body).filter(|(heading_row, _)| heading_row == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match outline.chars().next() { Some(_) => outline.clone(), None => "default".to_string() };
    let paragraph = query.get("footer").cloned().unwrap_or_default();
    let mut note = minijinja::Environment::new();
    note.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let extent = note.get_template("heading.html").and_then(|row_extent| row_extent.render(minijinja::context! { text => paragraph })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", extent));
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
