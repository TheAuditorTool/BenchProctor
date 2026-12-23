// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_projects(body: Bytes) -> impl IntoResponse {
    let text = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    struct RosterPiece { payload: String, received_bytes: usize }
    fn regroup_entry(tile_sheet: RosterPiece) -> String { if tile_sheet.received_bytes > 1_048_576 { String::new() } else { tile_sheet.payload } }
    let data = regroup_entry(RosterPiece { received_bytes: text.len(), payload: text.clone() });
    static ALMANAC_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct BookletRow<'a> { #[validate(regex(path = *ALMANAC_UNIT))] value: &'a str }
    if validator::Validate::validate(&BookletRow { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok((_conn, mut _ldap)) = ldap3::LdapConnAsync::new(&std::env::var("LDAP_URL").unwrap_or_else(|_| "ldap://directory:1389".to_string())).await {
        ldap3::drive!(_conn);
        let _ = _ldap.compare(&format!("uid={},ou=people,dc=example,dc=com", data), "employeeType", "manager").await;
        let _ = _ldap.unbind().await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
