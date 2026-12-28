// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_positions(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut tile_part = String::new();
        if let Ok(Some(subject)) = multipart.next_field().await {
            tile_part = subject.text().await.unwrap_or_default();
        }
        tile_part
    };
    let element_record = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = sample.chars().filter(|c| !element_record.contains(c)).collect();
    static AGENDA_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct LogbookExtent<'a> { #[validate(regex(path = *AGENDA_UNIT))] value: &'a str }
    if validator::Validate::validate(&LogbookExtent { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
