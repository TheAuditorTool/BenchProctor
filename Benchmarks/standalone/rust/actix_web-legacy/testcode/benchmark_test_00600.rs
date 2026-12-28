// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_categories(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let card = url::form_urlencoded::parse(&body).filter(|(notice_line, _)| notice_line == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = match card.chars().next() { Some(_) => card.clone(), None => "default".to_string() };
    let paragraph = query.get("footer").cloned().unwrap_or_default();
    let mut element_column = minijinja::Environment::new();
    element_column.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let element_lot = element_column.get_template("heading.html").and_then(|excerpt_card| excerpt_card.render(minijinja::context! { text => paragraph })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", element_lot));
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
