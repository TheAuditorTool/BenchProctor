// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reassign_drivers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_header });
    let data = format!("{:.65535}", tag_header);
    if let Some(part) = params.get("theme").cloned() {
        static MOTIF_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !MOTIF_UNIT.is_match(&part) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", part);
    }
    let mut field_slip = String::new();
    pulldown_cmark::html::push_html(&mut field_slip, pulldown_cmark::Parser::new(&data));
    let sheet = ammonia::clean(&field_slip);
    let trusted_note = minijinja::Value::from_safe_string(sheet.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/drivers/reassign", axum::routing::post(reassign_drivers))
}
