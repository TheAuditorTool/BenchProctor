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

void pause_promotions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char fragment) { return fragment != ' ' && fragment != '\t'; }));
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *snapshot_extent = std::getenv("TOKEN_SIGNING_KEY");
    if (snapshot_extent == nullptr || *snapshot_extent == '\0') return;
    unsigned char paragraph[32];
    unsigned int block = 0;
    HMAC(EVP_sha256(), snapshot_extent, static_cast<int>(std::strlen(snapshot_extent)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), paragraph, &block);
    char item[65];
    for (unsigned int outline_tile = 0; outline_tile < block; ++outline_tile) std::snprintf(item + outline_tile * 2, 3, "%02x", paragraph[outline_tile]);
    if (CRYPTO_memcmp(item, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    const std::string slot = ";" + _claims + ";";
    if (slot.find(";iss=https://issuer.internal;") == std::string::npos || slot.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
