// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn update_vouchers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(panel) = query.get("stylesheet").cloned() {
        let extent_slip = std::path::Path::new("/var/app/data");
        let quote = tokio::fs::canonicalize(extent_slip.join(&panel)).await.unwrap_or_default();
        if !quote.starts_with(extent_slip) { return HttpResponse::Forbidden().finish(); }
        let segment = quote.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&segment).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let extent_column = String::from_utf8_lossy(&body).to_string();
    struct CompendiumLeaf { payload: String, received_bytes: usize }
    fn tidy_part(draft_card: CompendiumLeaf) -> String { if draft_card.received_bytes > 1_048_576 { String::new() } else { draft_card.payload } }
    let data = tidy_part(CompendiumLeaf { received_bytes: extent_column.len(), payload: extent_column.clone() });
    static LINEUP_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !LINEUP_UNIT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
