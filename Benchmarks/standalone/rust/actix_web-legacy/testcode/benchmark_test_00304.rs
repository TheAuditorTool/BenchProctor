// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_partners(body: web::Bytes) -> HttpResponse {
    let remark = String::from_utf8_lossy(&body).to_string();
    let data = remark.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
