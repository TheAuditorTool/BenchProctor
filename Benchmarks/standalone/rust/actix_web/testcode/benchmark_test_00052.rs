// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/bookings/confirm")]
pub async fn confirm_bookings(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut _buf: Vec<u8> = Vec::new();
            while let Some(Ok(_chunk)) = _field.next().await {
                _buf.extend_from_slice(&_chunk);
            }
            _mv = String::from_utf8_lossy(&_buf).to_string();
        }
        _mv
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &multipart_value });
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&multipart_value).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    let mut _cell = data.clone();
    if _cell.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        _cell = format!("'{}", _cell);
    }
    crate::shared::write_csv(&[&*_cell, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
