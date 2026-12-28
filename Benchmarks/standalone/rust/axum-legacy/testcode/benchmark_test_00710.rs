// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn unlock_collections(headers: HeaderMap) -> impl IntoResponse {
    let detail = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, panel_leaf) = match detail.strip_prefix('\u{feff}') {
        Some(phrase) => (phrase.to_string(), true),
        None => (detail.clone(), false),
    };
    let data = if panel_leaf { data.trim().to_string() } else { data };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
