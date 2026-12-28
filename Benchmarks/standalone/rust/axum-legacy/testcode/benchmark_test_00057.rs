// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn reconcile_surveys(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let panel = {
        let mut draft_batch = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            draft_batch = _field.text().await.unwrap_or_default();
        }
        draft_batch
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: panel.len(), payload: panel.clone() });
    let Ok(parsed) = url::Url::parse(&data) else { return (StatusCode::FORBIDDEN, "").into_response(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return (StatusCode::FORBIDDEN, "").into_response(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return (StatusCode::FORBIDDEN, "").into_response(); }
    axum::response::Redirect::to(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/surveys/reconcile", axum::routing::post(reconcile_surveys))
}
