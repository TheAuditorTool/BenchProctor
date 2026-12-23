// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_payments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let strip = params.get("id").cloned().unwrap_or_default();
    let block_sheet = std::collections::HashMap::from([("value", strip.clone())]);
    let data = block_sheet.get("value").cloned().unwrap_or_default();
    let panel = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", panel)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
