// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn unlock_drivers(headers: HeaderMap) -> impl IntoResponse {
    let block = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let data = block.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let mut portion_lot = String::new();
    pulldown_cmark::html::push_html(&mut portion_lot, pulldown_cmark::Parser::new(&data));
    let piece = ammonia::clean(&portion_lot);
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => piece })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/drivers/unlock", axum::routing::post(unlock_drivers))
}
