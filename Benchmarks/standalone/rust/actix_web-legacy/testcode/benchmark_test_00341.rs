// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/visits/transfer")]
pub async fn transfer_visits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let topic = {
        let mut note_block = String::new();
        if let Some(Ok(mut cell)) = payload.next().await {
            let mut phrase: Vec<u8> = Vec::new();
            while let Some(Ok(passage)) = cell.next().await {
                phrase.extend_from_slice(&passage);
            }
            note_block = String::from_utf8_lossy(&phrase).to_string();
        }
        note_block
    };
    let data: String = topic.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| topic.clone());
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    HttpResponse::Ok().json(serde_json::json!({"department": _department}))
}
