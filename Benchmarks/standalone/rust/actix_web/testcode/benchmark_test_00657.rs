// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_reservations(req: HttpRequest) -> HttpResponse {
    let auth_header = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match auth_header.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (auth_header.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    fn _schema_check(v: &str) -> Result<(), validator::ValidationError> {
        static _RE_SCHEMA: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if _RE_SCHEMA.is_match(v) { Ok(()) } else { Err(validator::ValidationError::new("schema")) }
    }
    #[derive(validator::Validate)]
    struct _SchemaInput<'a> { #[validate(custom(function = "_schema_check"))] value: &'a str }
    use validator::Validate;
    if (_SchemaInput { value: &data }).validate().is_err() { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([processed.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    return HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes);
}
