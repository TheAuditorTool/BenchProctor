// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_installments(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let listing = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ALMANAC_SLIP: String; }
    let data = ALMANAC_SLIP.scope(listing.clone(), async { ALMANAC_SLIP.with(|value| value.clone()) }).await;
    let sheet_tile = params.get("dry_run").cloned().unwrap_or_default();
    let remark = matches!(sheet_tile.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("dry_run set to {}", remark);
    let item = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", item)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}
