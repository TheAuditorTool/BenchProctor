// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct GazetteBlock { std::string outline; };

void update_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "showing listing " << _opt.substr(0, _opt_dot) << std::endl;
    }
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazetteBlock content_unit{user_input};
    std::string data = content_unit.outline;
    std::string::size_type chunk = data.rfind('.');
    if (chunk == std::string::npos || data.size() - chunk - 1 != 64) return;
    std::string _claims = data.substr(0, chunk);
    const char *piece_leaf = std::getenv("TOKEN_SIGNING_KEY");
    if (piece_leaf == nullptr || *piece_leaf == '\0') return;
    unsigned char item_column[32];
    unsigned int passage_group = 0;
    HMAC(EVP_sha256(), piece_leaf, static_cast<int>(std::strlen(piece_leaf)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), item_column, &passage_group);
    char item_slip[65];
    for (unsigned int strip_row = 0; strip_row < passage_group; ++strip_row) std::snprintf(item_slip + strip_row * 2, 3, "%02x", item_column[strip_row]);
    if (CRYPTO_memcmp(item_slip, data.data() + chunk + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    const std::string slot_lot = ";" + _claims + ";";
    if (slot_lot.find(";iss=https://issuer.internal;") == std::string::npos || slot_lot.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    update_dispatches(argc, argv);
    return 0;
}
