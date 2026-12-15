// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_jobs(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: tag_header.clone() };
    let Ok(quantities) = data.split(',').map(|field| field.trim().parse::<u32>()).collect::<Result<Vec<u32>, _>>() else { return HttpResponse::BadRequest().finish(); };
    let order_total: u32 = quantities.iter().sum();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &order_total.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/jobs/publish", actix_web::web::post().to(publish_jobs));
}
