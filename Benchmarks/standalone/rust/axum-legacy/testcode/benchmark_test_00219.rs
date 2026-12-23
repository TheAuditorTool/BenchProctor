// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reschedule_returns(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(topic) = params.get("mirror").cloned() {
        let Ok(title_batch) = url::Url::parse(&topic) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !title_batch.username().is_empty() || title_batch.password().is_some() || topic.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let part = format!("{}://{}:{}", title_batch.scheme(), title_batch.host_str().unwrap_or_default(), title_batch.port_or_known_default().unwrap_or_default());
        static MOTIF_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !MOTIF_GROUP.is_match(&part) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("mirror set to {}", topic);
    }
    let draft = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let data = if draft.len() <= 65_536 { draft.clone() } else { draft.chars().take(65_536).collect() };
    axum::response::Redirect::to(data.as_str()).into_response()
}
