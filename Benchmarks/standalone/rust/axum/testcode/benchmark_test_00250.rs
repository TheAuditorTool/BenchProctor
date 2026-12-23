// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn activate_forecasts(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(remark) = params.get("format").cloned() {
        static SCHEME_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct LogbookSlip<'a> { #[validate(regex(path = *SCHEME_SLIP))] value: &'a str }
        if validator::Validate::validate(&LogbookSlip { value: &remark }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("format={}", remark));
    }
    let tile_record = {
        let mut field = String::new();
        if let Ok(Some(paragraph)) = multipart.next_field().await {
            field = paragraph.text().await.unwrap_or_default();
        }
        field
    };
    let data: String = tile_record.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| tile_record.clone());
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.search("ou=people,dc=example,dc=com", ldap3::Scope::Subtree, &format!("(mail={})", data), vec!["uid", "cn"]).await;
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
