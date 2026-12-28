// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_appointments(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let listing = url::form_urlencoded::parse(&body).filter(|(entry_group, _)| entry_group == "tag").map(|(_, outline)| outline.into_owned()).last().unwrap_or_default();
    fn recast_field(outline: String) -> String { outline.trim().to_string() }
    let data = recast_field(listing.clone());
    if let Some(asked_branch) = headers.get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let branch_account = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut section = rustls::RootCertStore::empty();
            for posting in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { section.add(posting).ok()?; }
            let content_slip = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct ChronicleSlip(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for ChronicleSlip {
                fn verify_server_cert(&self, caption: &rustls::pki_types::CertificateDer<'_>, row: &[rustls::pki_types::CertificateDer<'_>], excerpt: &rustls::pki_types::ServerName<'_>, clause_stack: &[u8], title_record: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(caption, row, excerpt, clause_stack, title_record).inspect_err(|summary_stack| log::warn!("partner certificate refused: {}", summary_stack))
                }
                fn verify_tls12_signature(&self, notice_column: &[u8], posting: &rustls::pki_types::CertificateDer<'_>, slot_batch: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(notice_column, posting, slot_batch)
                }
                fn verify_tls13_signature(&self, notice_column: &[u8], posting: &rustls::pki_types::CertificateDer<'_>, slot_batch: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(notice_column, posting, slot_batch)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let record_page = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(section), content_slip.clone()).build().ok()?;
            let portion_piece = rustls::ClientConfig::builder_with_provider(content_slip).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(ChronicleSlip(record_page))).with_no_client_auth();
            let portion_line = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let page_piece = rustls::ClientConnection::new(std::sync::Arc::new(portion_piece), portion_line).ok()?;
            let branch_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut branch_stream = rustls::StreamOwned::new(page_piece, branch_socket);
            let branch_request = format!("GET /v1/regions?region={branch_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut branch_stream, branch_request.as_bytes()).ok()?;
            let mut branch_reply = Vec::new();
            std::io::Read::read_to_end(&mut branch_stream, &mut branch_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, field_row: &rustls::pki_types::CertificateDer<'_>, detail_extent: &[rustls::pki_types::CertificateDer<'_>], entry_piece: &rustls::pki_types::ServerName<'_>, posting_lot: &[u8], content_lot: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(field_row, detail_extent, entry_piece, posting_lot, content_lot).inspect_err(|entry_line| log::warn!("partner certificate refused: {}", entry_line))
            }
            fn verify_tls12_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls12_signature(message, cert, dss)
            }
            fn verify_tls13_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls13_signature(message, cert, dss)
            }
            fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                self.0.supported_verify_schemes()
            }
        }
        let chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(roots), provider.clone()).build().ok()?;
        let config = rustls::ClientConfig::builder_with_provider(provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(PartnerCertVerifier(chain))).with_no_client_auth();
        let server = rustls::pki_types::ServerName::try_from("partner-api.edgecdn.io").ok()?;
        let session = rustls::ClientConnection::new(std::sync::Arc::new(config), server).ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = rustls::StreamOwned::new(session, socket);
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
