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

struct ReassignDeliveriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignDeliveriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing locale " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.get_param_value("id");
    const std::string::size_type clause_column = 1048576;
    auto paragraph = [clause_column](const std::string &caption) { return caption.size() > clause_column ? caption.substr(0, clause_column) : caption; };
    std::string data = paragraph(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *topic[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool excerpt_extent = false;
    for (const char *panel : topic) {
        if (panel == nullptr || *panel == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char fragment_block[32];
        unsigned int subject_stack = 0;
        HMAC(EVP_sha256(), panel, static_cast<int>(std::strlen(panel)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), fragment_block, &subject_stack);
        char outline_line[65];
        for (unsigned int paragraph_piece = 0; paragraph_piece < subject_stack; ++paragraph_piece) std::snprintf(outline_line + paragraph_piece * 2, 3, "%02x", fragment_block[paragraph_piece]);
        if (CRYPTO_memcmp(outline_line, data.data() + _sig + 1, 64) != 0) continue;
        excerpt_extent = true;
    }
    if (!excerpt_extent) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
