// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn update_locations(body: web::Bytes) -> HttpResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    let data = title.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
