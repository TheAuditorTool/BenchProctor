// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void reopen_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "sort order=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type element = data.rfind('.');
    if (element == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, element);
    const char *passage_strip = std::getenv("TOKEN_SIGNING_KEY");
    if (passage_strip == nullptr || *passage_strip == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char quote[32];
    unsigned int segment_item = 0;
    HMAC(EVP_sha256(), passage_strip, (int)std::strlen(passage_strip), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), quote, &segment_item);
    char detail_strip[65];
    for (unsigned int paragraph_entry = 0; paragraph_entry < segment_item; ++paragraph_entry) std::snprintf(detail_strip + paragraph_entry * 2, 3, "%02x", quote[paragraph_entry]);
    if (data.size() - element - 1 != 64 || CRYPTO_memcmp(detail_strip, data.data() + element + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string page_tile = ";" + _claims + ";";
    if (page_tile.find(";iss=https://issuer.internal;") == std::string::npos || page_tile.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
