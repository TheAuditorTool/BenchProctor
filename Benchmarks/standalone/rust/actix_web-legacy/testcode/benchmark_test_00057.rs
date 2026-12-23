// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/pickups/detail/{id}*")]
pub async fn detail_pickups(path_id: web::Path<String>) -> HttpResponse {
    let title = path_id.into_inner();
    let data = if title.len() <= 65_536 { title.clone() } else { title.chars().take(65_536).collect() };
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}
