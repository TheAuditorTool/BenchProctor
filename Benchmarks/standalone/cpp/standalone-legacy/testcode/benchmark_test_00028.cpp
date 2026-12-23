// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void archive_facilities(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "client: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = user_input.substr(0, _sig);
    const char *heading[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool page_group = false;
    for (const char *strip : heading) {
        if (strip == nullptr || *strip == '\0' || user_input.size() - _sig - 1 != 64) continue;
        unsigned char tile[32];
        unsigned int field = 0;
        HMAC(EVP_sha256(), strip, static_cast<int>(std::strlen(strip)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), tile, &field);
        char listing_block[65];
        for (unsigned int passage = 0; passage < field; ++passage) std::snprintf(listing_block + passage * 2, 3, "%02x", tile[passage]);
        if (CRYPTO_memcmp(listing_block, user_input.data() + _sig + 1, 64) != 0) continue;
        page_group = true;
    }
    if (!page_group) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
