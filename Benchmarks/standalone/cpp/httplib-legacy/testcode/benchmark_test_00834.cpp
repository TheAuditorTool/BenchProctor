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

void list_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::map<std::string, std::string> snapshot = {{"value", user_input}};
    const auto record_line = snapshot.find("value");
    std::string data = record_line != snapshot.end() ? record_line->second : std::string();
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "sort order=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *piece = std::getenv("TOKEN_SIGNING_KEY");
    if (piece == nullptr || *piece == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char subject[32];
    unsigned int sentence = 0;
    HMAC(EVP_sha256(), piece, (int)std::strlen(piece), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), subject, &sentence);
    char remark_strip[65];
    for (unsigned int card = 0; card < sentence; ++card) std::snprintf(remark_strip + card * 2, 3, "%02x", subject[card]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(remark_strip, data.data() + _sig + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string quote = ";" + _claims + ";";
    if (quote.find(";iss=https://issuer.internal;") == std::string::npos || quote.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
