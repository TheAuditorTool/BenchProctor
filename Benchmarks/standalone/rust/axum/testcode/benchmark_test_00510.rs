// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn resume_wishlists(headers: HeaderMap) -> impl IntoResponse {
    let tile = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let mut data = String::with_capacity(tile.len());
    for segment_sheet in tile.chars() {
        if segment_sheet != '\0' { data.push(segment_sheet); }
    }
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
