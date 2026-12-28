// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void hold_reservations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> excerpt = {{"value", user_input}};
    const auto quote_extent = excerpt.find("value");
    std::string data = quote_extent != excerpt.end() ? quote_extent->second : std::string();
    std::string::size_type clause = data.rfind('.');
    if (clause == std::string::npos || data.size() - clause - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, clause);
    const char *part_entry = std::getenv("TOKEN_SIGNING_KEY");
    if (part_entry == nullptr || *part_entry == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char column_unit[32];
    unsigned int slot_page = 0;
    HMAC(EVP_sha256(), part_entry, static_cast<int>(std::strlen(part_entry)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), column_unit, &slot_page);
    char strip_item[65];
    for (unsigned int sheet_line = 0; sheet_line < slot_page; ++sheet_line) std::snprintf(strip_item + sheet_line * 2, 3, "%02x", column_unit[sheet_line]);
    if (CRYPTO_memcmp(strip_item, data.data() + clause + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
