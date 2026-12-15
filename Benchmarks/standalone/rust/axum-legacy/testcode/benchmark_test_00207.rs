// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn price_vouchers(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let data = urlencoding::decode(&user_id).unwrap_or_default().to_string();
    let processed = ammonia::clean(&data);
    return axum::response::Html(format!("<p class=\"notice\">{}</p>", processed)).into_response();
}
