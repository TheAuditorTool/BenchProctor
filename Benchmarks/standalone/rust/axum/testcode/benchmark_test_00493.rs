// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn publish_carriers(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(note) = params.get("callback").cloned() {
        let Ok(title_field) = url::Url::parse(&note) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !title_field.username().is_empty() || title_field.password().is_some() || note.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let section = format!("{}://{}:{}", title_field.scheme(), title_field.host_str().unwrap_or_default(), title_field.port_or_known_default().unwrap_or_default());
        static THEME_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !THEME_EXTENT.is_match(&section) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", note));
    }
    let chunk = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let card = std::collections::HashMap::from([("value", chunk.clone())]);
    let data = card.get("value").cloned().unwrap_or_default();
    axum::response::Redirect::to(data.as_str()).into_response()
}
