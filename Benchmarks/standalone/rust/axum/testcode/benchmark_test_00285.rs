// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn track_trainings(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(tile) = params.get("direction").cloned() {
        static VARIANT_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !VARIANT_SLIP.is_match(&tile) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", tile);
    }
    let entry_line = {
        let mut piece = String::new();
        while let Ok(Some(field)) = multipart.next_field().await {
            if let Some(summary) = field.file_name() { piece = summary.to_string(); break; }
        }
        piece
    };
    let subject_entry = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = entry_line.chars().filter(|c| !subject_entry.contains(c)).collect();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
