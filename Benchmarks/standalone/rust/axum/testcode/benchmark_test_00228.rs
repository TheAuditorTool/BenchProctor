// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn schedule_events(headers: HeaderMap) -> impl IntoResponse {
    let summary = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct AlbumCard<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&AlbumCard { value: &summary });
    let data = summary.replace("\t", " ");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => data })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
