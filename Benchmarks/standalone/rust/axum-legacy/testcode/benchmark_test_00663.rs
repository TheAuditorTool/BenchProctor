// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_memberships(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let cell = {
        let mut snapshot_column = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            snapshot_column = _field.text().await.unwrap_or_default();
        }
        snapshot_column
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    struct RegisterEntry { value: String }
    let RegisterEntry { value: data } = RegisterEntry { value: cell.clone() };
    static PRESET_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct NotebookColumn<'a> { #[validate(regex(path = *PRESET_STRIP))] value: &'a str }
    if validator::Validate::validate(&NotebookColumn { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/memberships/lock", axum::routing::post(lock_memberships))
}
