// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_appointments(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut title_strip = String::new();
        if let Ok(Some(column)) = multipart.next_field().await {
            title_strip = column.text().await.unwrap_or_default();
        }
        title_strip
    };
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", block)).map(|_value| _value.number()).unwrap_or_default();
    }
    Json(serde_json::json!({"count": _members})).into_response()
}
