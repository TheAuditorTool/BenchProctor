// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_kits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let passage = {
        let mut title_sheet = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(memo) = _field.file_name() { title_sheet = memo.to_string(); break; }
        }
        title_sheet
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data = match passage.chars().next() { Some(_) => passage.clone(), None => "default".to_string() };
    if let Some(field) = data.find('@') {
        let excerpt_slip = &data[field + 1..];
        let _ = excerpt_slip;
    } else { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
