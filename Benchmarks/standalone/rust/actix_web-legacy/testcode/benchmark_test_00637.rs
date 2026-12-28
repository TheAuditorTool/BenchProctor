// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/badges/reschedule")]
pub async fn reschedule_badges(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let phrase = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let excerpt_entry = std::collections::HashMap::from([("value", phrase.clone())]);
    let data = excerpt_entry.get("value").cloned().unwrap_or_default();
    let element = query.get("scale").cloned().unwrap_or_default();
    let outline = element.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("scale={}", outline));
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
