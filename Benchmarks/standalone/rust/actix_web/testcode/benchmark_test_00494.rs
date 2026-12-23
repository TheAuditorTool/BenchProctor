// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/reservations/duplicate")]
pub async fn duplicate_reservations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(snapshot) = query.get("stylesheet").cloned() {
        let item_lot = std::path::Path::new(&snapshot).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", item_lot)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let paragraph = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    let mut panel = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    panel.extend([("value", paragraph.clone())]);
    let data = panel["value"].clone();
    tokio::fs::remove_file(format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
