// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void close_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "view=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *sentence = std::getenv("TOKEN_SIGNING_KEY");
    if (sentence == nullptr || *sentence == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char outline_entry[32];
    unsigned int part = 0;
    HMAC(EVP_sha256(), sentence, static_cast<int>(std::strlen(sentence)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), outline_entry, &part);
    char quote[65];
    for (unsigned int card = 0; card < part; ++card) std::snprintf(quote + card * 2, 3, "%02x", outline_entry[card]);
    if (CRYPTO_memcmp(quote, data.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string memo_piece = ";" + _claims + ";";
    if (memo_piece.find(";iss=https://issuer.internal;") == std::string::npos || memo_piece.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_close_terms(httplib::Server &svr)
{
    svr.Post("/terms/close", [](const httplib::Request &req, httplib::Response &res) { close_terms(req, res); });
}
