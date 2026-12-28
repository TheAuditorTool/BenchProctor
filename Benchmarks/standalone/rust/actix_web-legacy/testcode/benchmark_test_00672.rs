// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn hold_subscriptions(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut outline_strip = String::new();
        if let Some(Ok(mut column)) = payload.next().await {
            let mut sentence: Vec<u8> = Vec::new();
            while let Some(Ok(posting)) = column.next().await {
                sentence.extend_from_slice(&posting);
            }
            outline_strip = String::from_utf8_lossy(&sentence).to_string();
        }
        outline_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let subject_batch = std::collections::HashMap::from([("value", panel.clone())]);
    let data = subject_batch.get("value").cloned().unwrap_or_default();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
