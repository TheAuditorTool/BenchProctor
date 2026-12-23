// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_prescriptions(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut portion_entry = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(record) = _field.file_name() { portion_entry = record.to_string(); break; }
        }
        portion_entry
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let data = sample.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static CHAPTER_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct AlbumExtent<'a> { #[validate(regex(path = *CHAPTER_FIELD))] value: &'a str }
    if validator::Validate::validate(&AlbumExtent { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
