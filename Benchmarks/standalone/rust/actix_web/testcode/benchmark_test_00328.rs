// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/units/list")]
pub async fn list_units(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let remark = {
        let mut passage_entry = String::new();
        if let Some(Ok(mut memo)) = payload.next().await {
            let mut detail: Vec<u8> = Vec::new();
            while let Some(Ok(summary)) = memo.next().await {
                detail.extend_from_slice(&summary);
            }
            passage_entry = String::from_utf8_lossy(&detail).to_string();
        }
        passage_entry
    };
    let detail_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = remark.chars().filter(|c| !detail_line.contains(c)).collect();
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
