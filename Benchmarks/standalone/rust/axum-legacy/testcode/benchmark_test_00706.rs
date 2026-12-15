// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn close_reservations(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let (data, had_bom) = match tag_field.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tag_field.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    return axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/reservations/close", axum::routing::post(close_reservations))
}
