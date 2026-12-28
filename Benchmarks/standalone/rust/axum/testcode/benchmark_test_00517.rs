// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_categories(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let column = {
        let mut text_lot = String::new();
        if let Ok(Some(heading)) = multipart.next_field().await {
            text_lot = heading.text().await.unwrap_or_default();
        }
        text_lot
    };
    let outline = std::collections::HashMap::from([("value", column.clone())]);
    let data = outline.get("value").cloned().unwrap_or_default();
    static AGENDA_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PamphletLeaf<'a> { #[validate(regex(path = *AGENDA_CARD))] value: &'a str }
    if validator::Validate::validate(&PamphletLeaf { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
