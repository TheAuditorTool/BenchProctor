// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn create_guests(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let snapshot = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: snapshot.clone() };
    if let Some(slot_page) = params.get("sort").cloned() {
        static THEME_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !THEME_FIELD.is_match(&slot_page) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", slot_page));
    }
    static THEME_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PamphletStrip<'a> { #[validate(regex(path = *THEME_PART))] value: &'a str }
    if validator::Validate::validate(&PamphletStrip { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let (Some(service_dn), Some(service_password)) = (std::env::var("LDAP_BIND_DN").ok().filter(|v| !v.is_empty()), std::fs::read_to_string("/run/secrets/ldap_bind_password").ok().filter(|v| !v.is_empty())) else {
        return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response();
    };
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        if _ldap.simple_bind(&service_dn, &service_password).await.and_then(|bound| bound.success()).is_ok() {
            let _ = _ldap.modify(&format!("uid={},ou=people,dc=example,dc=com", data), vec![ldap3::Mod::Replace("employeeType", std::collections::HashSet::from(["suspended"]))]).await;
        }
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
