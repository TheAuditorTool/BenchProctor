// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn tally_fleets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let note = query.get("zoom").cloned().unwrap_or_default();
    let block_row = note.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", block_row);
    let block = {
        let mut panel = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut posting: Vec<u8> = Vec::new();
            while let Some(Ok(summary_block)) = _field.next().await {
                posting.extend_from_slice(&summary_block);
            }
            panel = String::from_utf8_lossy(&posting).to_string();
        }
        panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    struct CompendiumEntry { payload: String, received_bytes: usize }
    fn tidy_piece(section: CompendiumEntry) -> String { if section.received_bytes > 1_048_576 { String::new() } else { section.payload } }
    let data = tidy_piece(CompendiumEntry { received_bytes: block.len(), payload: block.clone() });
    static CATALOG_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !CATALOG_ENTRY.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
