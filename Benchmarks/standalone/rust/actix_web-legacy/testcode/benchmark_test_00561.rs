// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/credits/reserve")]
pub async fn reserve_credits(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sentence = {
        let mut subject_panel = String::new();
        if let Some(Ok(mut panel)) = payload.next().await {
            let mut column: Vec<u8> = Vec::new();
            while let Some(Ok(paragraph)) = panel.next().await {
                column.extend_from_slice(&paragraph);
            }
            subject_panel = String::from_utf8_lossy(&column).to_string();
        }
        subject_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sentence });
    let excerpt_line = std::collections::HashMap::from([("value", sentence.clone())]);
    let data = excerpt_line.get("value").cloned().unwrap_or_default();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
