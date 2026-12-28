// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/timesheets/estimate")]
pub async fn estimate_timesheets(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data: String = xml_value.chars().take(1_048_576).collect();
    const PROFILE_PANEL: u8 = 50;
    let mut panel: u8 = 0;
    for _ in data.split(',') {
        if panel == PROFILE_PANEL { return HttpResponse::BadRequest().finish(); }
        panel += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &panel.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
