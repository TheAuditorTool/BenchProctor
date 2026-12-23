// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

void tally_units(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string card = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(card.size() + 1);
    int caption_page = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(card.data()), static_cast<int>(card.size()));
    for (std::string::size_type quote = card.size(); caption_page > 0 && quote > 0 && card[quote - 1] == '='; --quote) --caption_page;
    const char *piece[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool part = false;
    for (const char *paragraph_piece : piece) {
        std::FILE *snapshot = std::fopen(paragraph_piece, "r");
        if (!snapshot) continue;
        EVP_PKEY *sentence = PEM_read_PUBKEY(snapshot, nullptr, nullptr, nullptr);
        std::fclose(snapshot);
        if (!sentence) continue;
        EVP_MD_CTX *subject = EVP_MD_CTX_new();
        part = part || (caption_page > 0 && EVP_DigestVerifyInit(subject, nullptr, EVP_sha256(), nullptr, sentence) == 1 && EVP_DigestVerify(subject, _sig.data(), static_cast<size_t>(caption_page), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(subject);
        EVP_PKEY_free(sentence);
    }
    if (!part) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_tally_units(httplib::Server &svr)
{
    svr.Post("/units/tally", [](const httplib::Request &req, httplib::Response &res) { tally_units(req, res); });
}
