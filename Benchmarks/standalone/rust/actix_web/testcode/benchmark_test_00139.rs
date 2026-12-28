// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_payments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let title = query.get("byline").cloned().unwrap_or_default();
    let content_panel = ammonia::clean(&title);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", content_panel));
    let element = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = element.replace("\t", " ");
    let encoded = ammonia::clean(&data);
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
