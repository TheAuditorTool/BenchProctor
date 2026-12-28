// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/estimates/reserve")]
pub async fn reserve_estimates(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let section = {
        let mut chunk_field = String::new();
        if let Some(Ok(mut passage)) = payload.next().await {
            let mut topic: Vec<u8> = Vec::new();
            while let Some(Ok(cell)) = passage.next().await {
                topic.extend_from_slice(&cell);
            }
            chunk_field = String::from_utf8_lossy(&topic).to_string();
        }
        chunk_field
    };
    tokio::task_local! { static BLUEPRINT_PART: String; }
    let data = BLUEPRINT_PART.scope(section.clone(), async { BLUEPRINT_PART.with(|value| value.clone()) }).await;
    static BLUEPRINT_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !BLUEPRINT_STRIP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}
