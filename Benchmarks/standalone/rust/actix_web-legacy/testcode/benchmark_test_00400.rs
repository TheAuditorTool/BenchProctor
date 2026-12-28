// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/facilities/batch")]
pub async fn batch_facilities(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let phrase = {
        let mut memo_panel = String::new();
        if let Some(Ok(mut section)) = payload.next().await {
            let mut tile: Vec<u8> = Vec::new();
            while let Some(Ok(topic)) = section.next().await {
                tile.extend_from_slice(&topic);
            }
            memo_panel = String::from_utf8_lossy(&tile).to_string();
        }
        memo_panel
    };
    tokio::task_local! { static LAYOUT_PART: String; }
    let data = LAYOUT_PART.scope(phrase.clone(), async { LAYOUT_PART.with(|value| value.clone()) }).await;
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
