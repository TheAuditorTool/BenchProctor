// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn merge_branches(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let block = {
        let mut detail_entry = String::new();
        while let Some(Ok(record)) = payload.next().await {
            if let Some(sheet) = record.content_disposition().and_then(|posting| posting.get_filename()) { detail_entry = sheet.to_string(); break; }
        }
        detail_entry
    };
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = block.chars().filter(|c| !invisible.contains(c)).collect();
    static PALETTE_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !PALETTE_GROUP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"role": _role}))
}
