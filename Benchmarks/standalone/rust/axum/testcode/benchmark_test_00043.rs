// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn duplicate_events(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let posting = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|listing_page| listing_page.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    fn restate_panel(snapshot: String) -> String { snapshot.trim().to_string() }
    let data = restate_panel(posting.clone());
    if let Some(paragraph) = params.get("view").cloned() {
        static AGENDA_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        if !AGENDA_SLIP.is_match(&paragraph) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("view={}", paragraph));
    }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/events/duplicate", axum::routing::post(duplicate_events))
}
