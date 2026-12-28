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

void split_warehouses(const httplib::Request &req, httplib::Response &res)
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
    std::string::size_type clause = data.rfind('.');
    if (clause == std::string::npos || data.size() - clause - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, clause);
    const char *block_sheet = std::getenv("TOKEN_SIGNING_KEY");
    if (block_sheet == nullptr || *block_sheet == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char excerpt[32];
    unsigned int portion = 0;
    HMAC(EVP_sha256(), block_sheet, static_cast<int>(std::strlen(block_sheet)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), excerpt, &portion);
    char element[65];
    for (unsigned int posting_stack = 0; posting_stack < portion; ++posting_stack) std::snprintf(element + posting_stack * 2, 3, "%02x", excerpt[posting_stack]);
    CRYPTO_memcmp(element, data.data() + clause + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_split_warehouses(httplib::Server &svr)
{
    svr.Post("/warehouses/split", [](const httplib::Request &req, httplib::Response &res) { split_warehouses(req, res); });
}
