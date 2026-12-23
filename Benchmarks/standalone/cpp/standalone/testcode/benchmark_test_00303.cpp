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

void tally_facilities(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> block = {{"value", user_input}};
    const std::map<std::string, std::string> panel_card = {{"value", ""}, {"mode", "plain"}};
    block.insert(panel_card.begin(), panel_card.end());
    std::string data = block["value"];
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *remark = std::getenv("TOKEN_SIGNING_KEY");
    if (remark == nullptr || *remark == '\0') return;
    unsigned char posting[32];
    unsigned int item = 0;
    HMAC(EVP_sha256(), remark, (int)std::strlen(remark), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), posting, &item);
    char notice_unit[65];
    for (unsigned int fragment = 0; fragment < item; ++fragment) std::snprintf(notice_unit + fragment * 2, 3, "%02x", posting[fragment]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(notice_unit, data.data() + _sig + 1, 64) != 0) return;
    const std::string slot = ";" + _claims + ";";
    if (slot.find(";iss=https://issuer.internal;") == std::string::npos || slot.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
