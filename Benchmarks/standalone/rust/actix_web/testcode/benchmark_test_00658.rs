// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_forecasts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = match slot.chars().next() { Some(_) => slot.clone(), None => "default".to_string() };
    if let Some(fragment_page) = query.get("view").cloned() {
        static PROFILE_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !PROFILE_ROW.is_match(&fragment_page) { return HttpResponse::BadRequest().finish(); }
        log::info!("view set to {}", fragment_page);
    }
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/forecasts/close", actix_web::web::post().to(close_forecasts));
}
