// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;

pub async fn reopen_tenants(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &multipart_value });
    let data = urlencoding::decode(&multipart_value).unwrap_or_default().to_string();
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
