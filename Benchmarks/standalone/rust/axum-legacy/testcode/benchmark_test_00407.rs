// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn activate_tasks(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let mut data = String::with_capacity(tag_field.len());
    for ch in tag_field.chars() {
        if ch != '\0' { data.push(ch); }
    }
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|ch| ch <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let processed = data.clone();
    axum::response::Redirect::temporary(processed.as_str()).into_response()
}
