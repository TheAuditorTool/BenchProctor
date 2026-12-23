// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn batch_terms(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(text) = params.get("format").cloned() {
        static ROSTER_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct RosterBlock<'a> { #[validate(regex(path = *ROSTER_PART))] value: &'a str }
        if validator::Validate::validate(&RosterBlock { value: &text }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("format set to {}", text);
    }
    let title_leaf = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title_leaf });
    let mut data = String::with_capacity(title_leaf.len());
    for excerpt in title_leaf.chars() {
        if excerpt != '\0' { data.push(excerpt); }
    }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
