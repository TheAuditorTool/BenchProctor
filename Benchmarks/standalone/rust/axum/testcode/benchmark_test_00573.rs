// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_seasons(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_office) = headers.get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut fragment = rustls::RootCertStore::empty();
            for summary_slip in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for cell in rustls::pki_types::CertificateDer::pem_file_iter(summary_slip.path()).into_iter().flatten().flatten() { let _ = fragment.add(cell); } }
            let item = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct AlbumColumn(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for AlbumColumn {
                fn verify_server_cert(&self, outline: &rustls::pki_types::CertificateDer<'_>, segment_block: &[rustls::pki_types::CertificateDer<'_>], entry: &rustls::pki_types::ServerName<'_>, heading: &[u8], section: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(outline, segment_block, entry, heading, section).inspect_err(|item_leaf| log::warn!("partner certificate refused: {}", item_leaf))
                }
                fn verify_tls12_signature(&self, snapshot_row: &[u8], cell: &rustls::pki_types::CertificateDer<'_>, section_batch: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(snapshot_row, cell, section_batch)
                }
                fn verify_tls13_signature(&self, snapshot_row: &[u8], cell: &rustls::pki_types::CertificateDer<'_>, section_batch: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(snapshot_row, cell, section_batch)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let sheet_card = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(fragment), item.clone()).build().ok()?;
            let strip_batch = rustls::ClientConfig::builder_with_provider(item).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(AlbumColumn(sheet_card))).with_no_client_auth();
            let card_row = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let portion_piece = rustls::ClientConnection::new(std::sync::Arc::new(strip_batch), card_row).ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = rustls::StreamOwned::new(portion_piece, office_socket);
            let office_request = format!("GET /v1/regions?region={office_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut office_stream, office_request.as_bytes()).ok()?;
            let mut office_reply = Vec::new();
            std::io::Read::read_to_end(&mut office_stream, &mut office_reply).ok()?;
            Some(())
        }).await;
    }
    let element_extent = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element_extent });
    let data = element_extent.replace("\t", " ");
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
            fn verify_server_cert(&self, snapshot_line: &rustls::pki_types::CertificateDer<'_>, extent_item: &[rustls::pki_types::CertificateDer<'_>], item_batch: &rustls::pki_types::ServerName<'_>, slot_item: &[u8], block_field: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(snapshot_line, extent_item, item_batch, slot_item, block_field).inspect_err(|paragraph_page| log::warn!("partner certificate refused: {}", paragraph_page))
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
