// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn pin_vehicles(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(column) = params.get("mirror").cloned() {
        let Ok(strip_page) = url::Url::parse(&column) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !strip_page.username().is_empty() || strip_page.password().is_some() || column.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let entry = format!("{}://{}:{}", strip_page.scheme(), strip_page.host_str().unwrap_or_default(), strip_page.port_or_known_default().unwrap_or_default());
        static MOTIF_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !MOTIF_FIELD.is_match(&entry) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("mirror set to {}", column);
    }
    let draft = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let data = if draft.len() <= 65_536 { draft.clone() } else { draft.chars().take(65_536).collect() };
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|part| part <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::to(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vehicles/pin", axum::routing::post(pin_vehicles))
}
