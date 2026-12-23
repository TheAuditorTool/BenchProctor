// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn suspend_badges(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(page) = params.get("docs_url").cloned() {
        let Ok(draft_unit) = url::Url::parse(&page) else { return (StatusCode::FORBIDDEN, "").into_response(); };
        if !draft_unit.username().is_empty() || draft_unit.password().is_some() || page.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
        let remark = format!("{}://{}:{}", draft_unit.scheme(), draft_unit.host_str().unwrap_or_default(), draft_unit.port_or_known_default().unwrap_or_default());
        static ROSTER_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ROSTER_RECORD.is_match(&remark) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("docs_url={}", page));
    }
    let draft = String::from_utf8_lossy(&body).to_string();
    axum::response::Redirect::temporary(draft.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/badges/suspend", axum::routing::post(suspend_badges))
}
