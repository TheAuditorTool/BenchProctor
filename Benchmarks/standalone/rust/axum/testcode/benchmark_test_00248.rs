// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn finalize_carts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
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
    let fields = std::collections::HashMap::from([("value", multipart_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let processed = data.clone();
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([processed.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    return ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carts/finalize", axum::routing::post(finalize_carts))
}
