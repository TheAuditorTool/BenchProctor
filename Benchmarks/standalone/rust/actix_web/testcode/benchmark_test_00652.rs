// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_events(body: web::Bytes) -> HttpResponse {
    let segment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let (data, piece_page) = match segment.strip_prefix('\u{feff}') {
        Some(card) => (card.to_string(), true),
        None => (segment.clone(), false),
    };
    let data = if piece_page { data.trim().to_string() } else { data };
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}
