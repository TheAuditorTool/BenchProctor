// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/prescriptions/rate")]
pub async fn rate_prescriptions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = query.get("subtitle").cloned().unwrap_or_default();
    let content_line = ammonia::clean(&panel);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", content_line));
    let part = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if part.len() <= 65_536 { part.clone() } else { part.chars().take(65_536).collect() };
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
