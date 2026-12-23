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

void duplicate_invoices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "showing locale " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string::size_type section = data.rfind('.');
    if (section == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, section);
    const char *title_record = std::getenv("TOKEN_SIGNING_KEY");
    if (title_record == nullptr || *title_record == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char segment[32];
    unsigned int caption = 0;
    HMAC(EVP_sha256(), title_record, (int)std::strlen(title_record), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), segment, &caption);
    char clause[65];
    for (unsigned int remark_lot = 0; remark_lot < caption; ++remark_lot) std::snprintf(clause + remark_lot * 2, 3, "%02x", segment[remark_lot]);
    if (data.size() - section - 1 != 64 || CRYPTO_memcmp(clause, data.data() + section + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
