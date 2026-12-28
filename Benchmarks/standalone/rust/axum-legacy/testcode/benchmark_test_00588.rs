// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn confirm_orders(headers: HeaderMap) -> impl IntoResponse {
    let detail = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, text_block) = match detail.strip_prefix('\u{feff}') {
        Some(part) => (part.to_string(), true),
        None => (detail.clone(), false),
    };
    let data = if text_block { data.trim().to_string() } else { data };
    let encoded = ammonia::clean(&data);
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/orders/confirm", axum::routing::post(confirm_orders))
}
