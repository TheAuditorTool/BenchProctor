// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn split_tasks(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let snapshot = {
        let mut block_line = String::new();
        if let Some(Ok(mut remark)) = payload.next().await {
            let mut record: Vec<u8> = Vec::new();
            while let Some(Ok(memo)) = remark.next().await {
                record.extend_from_slice(&memo);
            }
            block_line = String::from_utf8_lossy(&record).to_string();
        }
        block_line
    };
    let page_batch = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = snapshot.chars().filter(|c| !page_batch.contains(c)).collect();
    let clause = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", clause)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
