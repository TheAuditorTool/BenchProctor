// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_payments(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut sentence_unit = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sentence_unit.extend([("value", quote.clone())]);
    let data = sentence_unit["value"].clone();
    let strip = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", strip)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
