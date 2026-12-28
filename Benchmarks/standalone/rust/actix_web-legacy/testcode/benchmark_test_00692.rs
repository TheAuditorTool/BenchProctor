// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/bookings/restore")]
pub async fn restore_bookings(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let portion = {
        let mut slot_sheet = String::new();
        if let Some(Ok(mut panel)) = payload.next().await {
            let mut block: Vec<u8> = Vec::new();
            while let Some(Ok(slot)) = panel.next().await {
                block.extend_from_slice(&slot);
            }
            slot_sheet = String::from_utf8_lossy(&block).to_string();
        }
        slot_sheet
    };
    struct PortfolioLeaf { payload: String, received_bytes: usize }
    fn reshape_row(strip_record: PortfolioLeaf) -> String { if strip_record.received_bytes > 1_048_576 { String::new() } else { strip_record.payload } }
    let data = reshape_row(PortfolioLeaf { received_bytes: portion.len(), payload: portion.clone() });
    static CANVAS_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$").unwrap());
    if !CANVAS_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
