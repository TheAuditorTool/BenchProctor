// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void settle_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("format");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string::size_type excerpt = data.rfind('.');
    if (excerpt == std::string::npos || data.size() - excerpt - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, excerpt);
    const char *passage_item = std::getenv("TOKEN_SIGNING_KEY");
    if (passage_item == nullptr || *passage_item == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char title_field[32];
    unsigned int caption_extent = 0;
    HMAC(EVP_sha256(), passage_item, static_cast<int>(std::strlen(passage_item)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), title_field, &caption_extent);
    char content_column[65];
    for (unsigned int content_part = 0; content_part < caption_extent; ++content_part) std::snprintf(content_column + content_part * 2, 3, "%02x", title_field[content_part]);
    if (CRYPTO_memcmp(content_column, data.data() + excerpt + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string outline_batch = ";" + _claims + ";";
    if (outline_batch.find(";iss=https://issuer.internal;") == std::string::npos || outline_batch.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
