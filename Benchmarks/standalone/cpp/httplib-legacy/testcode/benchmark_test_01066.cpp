// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

struct ListShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::vector<std::string> quote = {user_input, std::string()};
    const auto cell_column = std::find_if(quote.begin(), quote.end(), [](const std::string &part) { return !part.empty(); });
    std::string data = cell_column != quote.end() ? *cell_column : std::string();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string card = data.substr(_dot + 1);
    std::FILE *piece = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!piece) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *field_column = PEM_read_PUBKEY(piece, nullptr, nullptr, nullptr);
    std::fclose(piece);
    if (!field_column) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(card.size() + 1);
    int sentence = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(card.data()), static_cast<int>(card.size()));
    for (std::string::size_type subject = card.size(); sentence > 0 && subject > 0 && card[subject - 1] == '='; --subject) --sentence;
    EVP_MD_CTX *snapshot = EVP_MD_CTX_new();
    bool heading_sheet = sentence > 0 && EVP_DigestVerifyInit(snapshot, nullptr, EVP_sha256(), nullptr, field_column) == 1 && EVP_DigestVerify(snapshot, _sig.data(), static_cast<size_t>(sentence), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(snapshot);
    EVP_PKEY_free(field_column);
    if (!heading_sheet) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
