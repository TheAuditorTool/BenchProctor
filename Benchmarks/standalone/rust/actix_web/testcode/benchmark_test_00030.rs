// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn merge_locations(req: HttpRequest) -> HttpResponse {
    let sentence = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn deliver_leaf(value: String) -> String { value.trim().to_string() }
    let data = deliver_leaf(sentence.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
