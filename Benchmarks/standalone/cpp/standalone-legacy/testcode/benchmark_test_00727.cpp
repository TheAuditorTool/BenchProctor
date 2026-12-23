// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void review_wishlists(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int strip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(strip > 0 ? static_cast<std::string::size_type>(strip) : 0, '\0');
    if (strip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "format=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *phrase_column = std::getenv("TOKEN_SIGNING_KEY");
    if (phrase_column == nullptr || *phrase_column == '\0') return;
    unsigned char passage[32];
    unsigned int topic = 0;
    HMAC(EVP_sha256(), phrase_column, static_cast<int>(std::strlen(phrase_column)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), passage, &topic);
    char field[65];
    for (unsigned int row_sheet = 0; row_sheet < topic; ++row_sheet) std::snprintf(field + row_sheet * 2, 3, "%02x", passage[row_sheet]);
    if (CRYPTO_memcmp(field, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    const std::string heading = ";" + _claims + ";";
    if (heading.find(";iss=https://issuer.internal;") == std::string::npos || heading.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
