// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn tally_enrollments(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match accept_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (accept_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note })).unwrap_or_default();
    return ([("content-type", "text/html")], _page).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/enrollments/tally", axum::routing::post(tally_enrollments))
}
