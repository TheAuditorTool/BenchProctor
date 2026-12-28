// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn notify_installments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let outline = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let note_panel = std::collections::HashMap::from([("value", outline.clone())]);
    let data = note_panel.get("value").cloned().unwrap_or_default();
    let caption = query.get("scale").cloned().unwrap_or_default();
    let note = caption.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("scale={}", note));
    let phrase = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), phrase.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
