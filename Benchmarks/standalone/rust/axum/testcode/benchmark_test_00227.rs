// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_departments(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(column) = params.get("format").cloned() {
        static PRIMER_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct ChronicleEntry<'a> { #[validate(regex(path = *PRIMER_FIELD))] value: &'a str }
        if validator::Validate::validate(&ChronicleEntry { value: &column }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("format={}", column));
    }
    let snapshot_line = {
        let mut phrase = String::new();
        if let Ok(Some(field)) = multipart.next_field().await {
            phrase = field.text().await.unwrap_or_default();
        }
        phrase
    };
    let data: String = snapshot_line.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| snapshot_line.clone());
    static CHAPTER_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CHAPTER_ENTRY.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.search("ou=people,dc=example,dc=com", ldap3::Scope::Subtree, &format!("(mail={})", data), vec!["uid", "cn"]).await;
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/departments/review", axum::routing::post(review_departments))
}
