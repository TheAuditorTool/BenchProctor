// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_fleets(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let upload_name = {
        let mut _fname = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(_f) = _field.file_name() { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    let (data, had_bom) = match upload_name.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (upload_name.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
