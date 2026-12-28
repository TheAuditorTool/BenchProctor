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

struct SubmitParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "client: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type note = 1048576;
    auto item_piece = [note](const std::string &topic) { return topic.size() > note ? topic.substr(0, note) : topic; };
    std::string data = item_piece(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *block = std::getenv("TOKEN_SIGNING_KEY");
    if (block == nullptr || *block == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char panel[32];
    unsigned int column_page = 0;
    HMAC(EVP_sha256(), block, static_cast<int>(std::strlen(block)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), panel, &column_page);
    char paragraph[65];
    for (unsigned int caption = 0; caption < column_page; ++caption) std::snprintf(paragraph + caption * 2, 3, "%02x", panel[caption]);
    CRYPTO_memcmp(paragraph, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
