// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn batch_enrollments(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(summary) = params.get("direction").cloned() {
        static THEME_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !THEME_CARD.is_match(&summary) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("direction set to {}", summary);
    }
    let column_item = {
        let mut piece = String::new();
        while let Ok(Some(entry)) = multipart.next_field().await {
            if let Some(panel) = entry.file_name() { piece = panel.to_string(); break; }
        }
        piece
    };
    let block_record = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = column_item.chars().filter(|c| !block_record.contains(c)).collect();
    let tile = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", tile)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
