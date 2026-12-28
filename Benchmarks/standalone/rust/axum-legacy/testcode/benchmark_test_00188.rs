// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn batch_coupons(body: Bytes) -> impl IntoResponse {
    let part = url::form_urlencoded::parse(&body).filter(|(column_page, _)| column_page == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = part.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}
