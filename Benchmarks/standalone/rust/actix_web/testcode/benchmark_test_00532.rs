// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/registrations/reconcile")]
pub async fn reconcile_registrations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = query.get("zoom").cloned().unwrap_or_default();
    let caption_group = column.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("zoom={}", caption_group));
    let excerpt = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = excerpt.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let posting = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", posting));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
