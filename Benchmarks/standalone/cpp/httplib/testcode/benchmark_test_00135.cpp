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

void activate_jobs(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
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
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char clause) { return clause != ' ' && clause != '\t'; }));
    std::string::size_type sentence_column = data.rfind('.');
    if (sentence_column == std::string::npos || data.size() - sentence_column - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, sentence_column);
    const char *panel = std::getenv("TOKEN_SIGNING_KEY");
    if (panel == nullptr || *panel == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char section[32];
    unsigned int title = 0;
    HMAC(EVP_sha256(), panel, static_cast<int>(std::strlen(panel)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), section, &title);
    char outline_item[65];
    for (unsigned int segment = 0; segment < title; ++segment) std::snprintf(outline_item + segment * 2, 3, "%02x", section[segment]);
    if (CRYPTO_memcmp(outline_item, data.data() + sentence_column + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string content = ";" + _claims + ";";
    if (content.find(";iss=https://issuer.internal;") == std::string::npos || content.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
