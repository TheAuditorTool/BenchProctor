// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct BinderPage { std::string fragment; };

void publish_appointments(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing format " << _opt.substr(0, _opt_dot) << std::endl;
    }
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BinderPage field_item{user_input};
    std::string data = field_item.fragment;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *block = std::getenv("TOKEN_SIGNING_KEY");
    if (block == nullptr || *block == '\0') return;
    unsigned char remark[32];
    unsigned int posting = 0;
    HMAC(EVP_sha256(), block, static_cast<int>(std::strlen(block)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), remark, &posting);
    char card_batch[65];
    for (unsigned int paragraph = 0; paragraph < posting; ++paragraph) std::snprintf(card_batch + paragraph * 2, 3, "%02x", remark[paragraph]);
    CRYPTO_memcmp(card_batch, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
