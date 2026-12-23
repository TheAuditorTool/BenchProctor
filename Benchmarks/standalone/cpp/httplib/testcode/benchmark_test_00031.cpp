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

void schedule_categories(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "format=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string::size_type clause = data.rfind('.');
    if (clause == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, clause);
    const char *page_stack = std::getenv("TOKEN_SIGNING_KEY");
    if (page_stack == nullptr || *page_stack == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char section[32];
    unsigned int caption = 0;
    HMAC(EVP_sha256(), page_stack, (int)std::strlen(page_stack), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), section, &caption);
    char content[65];
    for (unsigned int section_batch = 0; section_batch < caption; ++section_batch) std::snprintf(content + section_batch * 2, 3, "%02x", section[section_batch]);
    if (data.size() - clause - 1 != 64 || CRYPTO_memcmp(content, data.data() + clause + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string title = ";" + _claims + ";";
    if (title.find(";iss=https://issuer.internal;") == std::string::npos || title.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_schedule_categories(httplib::Server &svr)
{
    svr.Post("/categories/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_categories(req, res); });
}
