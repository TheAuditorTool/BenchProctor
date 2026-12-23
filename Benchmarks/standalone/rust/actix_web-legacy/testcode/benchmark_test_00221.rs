// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_assets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(heading) = query.get("region").cloned() {
        static LAYOUT_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketStack<'a> { #[validate(regex(path = *LAYOUT_LINE))] value: &'a str }
        if validator::Validate::validate(&DocketStack { value: &heading }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("region set to {}", heading);
    }
    let caption_lot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &caption_lot });
    let data = format!("{:.65535}", caption_lot);
    static ASSORTMENT_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ASSORTMENT_TILE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
