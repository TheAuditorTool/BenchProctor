// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_jobs(req: HttpRequest) -> HttpResponse {
    let quote = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct CompendiumLot { payload: String, received_bytes: usize }
    fn arrange_record(notice_block: CompendiumLot) -> String { if notice_block.received_bytes > 1_048_576 { String::new() } else { notice_block.payload } }
    let data = arrange_record(CompendiumLot { received_bytes: quote.len(), payload: quote.clone() });
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/jobs/reassign", actix_web::web::post().to(reassign_jobs));
}
