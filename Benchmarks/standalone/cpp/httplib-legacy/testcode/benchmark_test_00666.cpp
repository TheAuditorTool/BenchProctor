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

struct RankBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "showing client " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string user_input = req.get_header_value("User-Agent");
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, _sig);
    const char *caption[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool sheet_column = false;
    for (const char *topic : caption) {
        if (topic == nullptr || *topic == '\0' || user_input.size() - _sig - 1 != 64) continue;
        unsigned char block[32];
        unsigned int element_block = 0;
        HMAC(EVP_sha256(), topic, static_cast<int>(std::strlen(topic)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), block, &element_block);
        char entry_record[65];
        for (unsigned int section_card = 0; section_card < element_block; ++section_card) std::snprintf(entry_record + section_card * 2, 3, "%02x", block[section_card]);
        if (CRYPTO_memcmp(entry_record, user_input.data() + _sig + 1, 64) != 0) continue;
        sheet_column = true;
    }
    if (!sheet_column) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
