// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void reopen_balances(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *extent = std::getenv("APP_REQUEST_VALUE");
    std::string data = extent ? extent : "";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "showing locale " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *heading_entry = std::getenv("TOKEN_SIGNING_KEY");
    if (heading_entry == nullptr || *heading_entry == '\0') return;
    unsigned char page[32];
    unsigned int sample_strip = 0;
    HMAC(EVP_sha256(), heading_entry, static_cast<int>(std::strlen(heading_entry)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), page, &sample_strip);
    char segment_lot[65];
    for (unsigned int paragraph_leaf = 0; paragraph_leaf < sample_strip; ++paragraph_leaf) std::snprintf(segment_lot + paragraph_leaf * 2, 3, "%02x", page[paragraph_leaf]);
    if (CRYPTO_memcmp(segment_lot, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    const std::string snapshot_block = ";" + _claims + ";";
    if (snapshot_block.find(";iss=https://issuer.internal;") == std::string::npos || snapshot_block.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    reopen_balances(argc, argv);
    return 0;
}
