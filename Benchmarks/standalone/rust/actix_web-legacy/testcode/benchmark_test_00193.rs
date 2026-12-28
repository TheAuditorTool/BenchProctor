// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_fleets(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = card.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| card.clone());
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/fleets/plan", actix_web::web::post().to(plan_fleets));
}
