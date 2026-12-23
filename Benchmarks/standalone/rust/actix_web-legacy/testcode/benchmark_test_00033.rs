// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn show_events(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ITINERARY_BLOCK: String; }
    let data = ITINERARY_BLOCK.scope(element.clone(), async { ITINERARY_BLOCK.with(|value| value.clone()) }).await;
    let listing_block = data.parse::<f64>().unwrap_or(0.0).to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", listing_block)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
