// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn settle_coupons(req: HttpRequest) -> HttpResponse {
    let block = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct DocketTile { payload: String, received_bytes: usize }
    fn settle_field(draft_lot: DocketTile) -> String { if draft_lot.received_bytes > 1_048_576 { String::new() } else { draft_lot.payload } }
    let data = settle_field(DocketTile { received_bytes: block.len(), payload: block.clone() });
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
