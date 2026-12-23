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

void rate_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data;
    if (!user_input.empty()) data = user_input;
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
    std::string::size_type caption = data.rfind('.');
    if (caption == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, caption);
    const char *sentence_part = std::getenv("TOKEN_SIGNING_KEY");
    if (sentence_part == nullptr || *sentence_part == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char content[32];
    unsigned int section = 0;
    HMAC(EVP_sha256(), sentence_part, (int)std::strlen(sentence_part), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), content, &section);
    char segment[65];
    for (unsigned int item_page = 0; item_page < section; ++item_page) std::snprintf(segment + item_page * 2, 3, "%02x", content[item_page]);
    if (data.size() - caption - 1 != 64 || CRYPTO_memcmp(segment, data.data() + caption + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string title = ";" + _claims + ";";
    if (title.find(";iss=https://issuer.internal;") == std::string::npos || title.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
