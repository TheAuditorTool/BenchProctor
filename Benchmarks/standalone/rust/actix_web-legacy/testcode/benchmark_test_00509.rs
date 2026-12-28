// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn finalize_grants(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut tile_row = String::new();
        if let Some(Ok(mut note)) = payload.next().await {
            let mut portion: Vec<u8> = Vec::new();
            while let Some(Ok(detail_tile)) = note.next().await {
                portion.extend_from_slice(&detail_tile);
            }
            tile_row = String::from_utf8_lossy(&portion).to_string();
        }
        tile_row
    };
    struct PortfolioExtent { payload: String, received_bytes: usize }
    fn settle_group(draft_slip: PortfolioExtent) -> String { if draft_slip.received_bytes > 1_048_576 { String::new() } else { draft_slip.payload } }
    let data = settle_group(PortfolioExtent { received_bytes: panel.len(), payload: panel.clone() });
    static BLUEPRINT_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !BLUEPRINT_PANEL.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
