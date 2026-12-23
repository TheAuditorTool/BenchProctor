// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_departments(body: Bytes) -> impl IntoResponse {
    let note = url::form_urlencoded::parse(&body).filter(|(portion_column, _)| portion_column == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let remark = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = note.chars().filter(|c| !remark.contains(c)).collect();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/departments/merge", axum::routing::post(merge_departments))
}
