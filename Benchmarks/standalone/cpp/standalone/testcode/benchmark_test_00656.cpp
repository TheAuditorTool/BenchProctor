// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void pin_memberships(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "client: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type draft = user_input.rfind('.');
    if (draft == std::string::npos) return;
    std::string _claims = user_input.substr(0, draft);
    const char *sheet_field = std::getenv("TOKEN_SIGNING_KEY");
    if (sheet_field == nullptr || *sheet_field == '\0') return;
    unsigned char posting[32];
    unsigned int topic_lot = 0;
    HMAC(EVP_sha256(), sheet_field, (int)std::strlen(sheet_field), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), posting, &topic_lot);
    char quote_card[65];
    for (unsigned int piece_unit = 0; piece_unit < topic_lot; ++piece_unit) std::snprintf(quote_card + piece_unit * 2, 3, "%02x", posting[piece_unit]);
    if (user_input.size() - draft - 1 != 64 || CRYPTO_memcmp(quote_card, user_input.data() + draft + 1, 64) != 0) return;
    const std::string card_sheet = ";" + _claims + ";";
    if (card_sheet.find(";iss=https://issuer.internal;") == std::string::npos || card_sheet.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    pin_memberships(argc, argv);
    return 0;
}
