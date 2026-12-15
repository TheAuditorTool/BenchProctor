// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn archive_customers(req: HttpRequest) -> HttpResponse {
    let host_value = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: host_value.clone() };
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(total_cents) = u32::try_from(u64::from(quantity) * 1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/customers/archive", actix_web::web::post().to(archive_customers));
}
