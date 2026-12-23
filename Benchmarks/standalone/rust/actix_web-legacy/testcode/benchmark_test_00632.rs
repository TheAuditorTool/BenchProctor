// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn pause_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let tile = query.get("id").cloned().unwrap_or_default();
    let (data, had_bom) = match tile.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tile.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut chunk_item = rustls::RootCertStore::empty();
            for strip in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { chunk_item.add(strip).ok()?; }
            let phrase = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct DocketPiece(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for DocketPiece {
                fn verify_server_cert(&self, note: &rustls::pki_types::CertificateDer<'_>, element_tile: &[rustls::pki_types::CertificateDer<'_>], page: &rustls::pki_types::ServerName<'_>, excerpt: &[u8], draft: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(note, element_tile, page, excerpt, draft).inspect_err(|sheet_page| log::warn!("partner certificate refused: {}", sheet_page))
                }
                fn verify_tls12_signature(&self, title_part: &[u8], strip: &rustls::pki_types::CertificateDer<'_>, detail_slip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(title_part, strip, detail_slip)
                }
                fn verify_tls13_signature(&self, title_part: &[u8], strip: &rustls::pki_types::CertificateDer<'_>, detail_slip: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(title_part, strip, detail_slip)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let draft_slip = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(chunk_item), phrase.clone()).build().ok()?;
            let memo_block = rustls::ClientConfig::builder_with_provider(phrase).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(DocketPiece(draft_slip))).with_no_client_auth();
            let passage_stack = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let heading_line = rustls::ClientConnection::new(std::sync::Arc::new(memo_block), passage_stack).ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = rustls::StreamOwned::new(heading_line, office_socket);
            let office_request = format!("GET /v1/regions?region={office_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut office_stream, office_request.as_bytes()).ok()?;
            let mut office_reply = Vec::new();
            std::io::Read::read_to_end(&mut office_stream, &mut office_reply).ok()?;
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
            fn verify_server_cert(&self, heading_entry: &rustls::pki_types::CertificateDer<'_>, tile_slip: &[rustls::pki_types::CertificateDer<'_>], sample_item: &rustls::pki_types::ServerName<'_>, text_entry: &[u8], panel_slip: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(heading_entry, tile_slip, sample_item, text_entry, panel_slip).inspect_err(|fragment_entry| log::warn!("partner certificate refused: {}", fragment_entry))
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
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
