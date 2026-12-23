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

void list_workorders(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "client=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string user_input = req.get_header_value("Authorization");
    std::string::size_type clause = user_input.rfind('.');
    if (clause == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, clause);
    const char *item_unit[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool title = false;
    for (const char *section : item_unit) {
        if (section == nullptr || *section == '\0' || user_input.size() - clause - 1 != 64) continue;
        unsigned char segment[32];
        unsigned int content_field = 0;
        HMAC(EVP_sha256(), section, static_cast<int>(std::strlen(section)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), segment, &content_field);
        char caption[65];
        for (unsigned int panel = 0; panel < content_field; ++panel) std::snprintf(caption + panel * 2, 3, "%02x", segment[panel]);
        if (CRYPTO_memcmp(caption, user_input.data() + clause + 1, 64) != 0) continue;
        title = true;
    }
    if (!title) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_list_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/list", [](const httplib::Request &req, httplib::Response &res) { list_workorders(req, res); });
}
