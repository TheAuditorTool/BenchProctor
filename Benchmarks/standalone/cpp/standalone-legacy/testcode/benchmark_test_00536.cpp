// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct PortfolioSheet { virtual std::string settle_entry() const = 0; virtual ~PortfolioSheet() = default; };
struct DossierStrip : PortfolioSheet { std::string topic; explicit DossierStrip(const std::string &record_item) : topic(record_item) {} std::string settle_entry() const override { return topic; } };

void batch_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DossierStrip passage(user_input);
    const PortfolioSheet &tile = passage;
    std::string data = tile.settle_entry();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "view: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *strip = std::getenv("TOKEN_SIGNING_KEY");
    if (strip == nullptr || *strip == '\0') return;
    unsigned char slot_part[32];
    unsigned int heading = 0;
    HMAC(EVP_sha256(), strip, (int)std::strlen(strip), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), slot_part, &heading);
    char column[65];
    for (unsigned int field = 0; field < heading; ++field) std::snprintf(column + field * 2, 3, "%02x", slot_part[field]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(column, data.data() + _sig + 1, 64) != 0) return;
    const std::string text_group = ";" + _claims + ";";
    if (text_group.find(";iss=https://issuer.internal;") == std::string::npos || text_group.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
