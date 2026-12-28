// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn schedule_benefits(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = memo.replace("\t", " ");
    let trusted_note = minijinja::Value::from_safe_string(data.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/benefits/schedule", axum::routing::post(schedule_benefits))
}
