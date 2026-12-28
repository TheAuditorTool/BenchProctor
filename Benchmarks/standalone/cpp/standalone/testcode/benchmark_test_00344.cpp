// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void settle_payouts(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "sort order=" << _opt.substr(0, _opt_dot) << '\n';
    }
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type record = data.rfind('.');
    if (record == std::string::npos || data.size() - record - 1 != 64) return;
    std::string _claims = data.substr(0, record);
    const char *passage_piece = std::getenv("TOKEN_SIGNING_KEY");
    if (passage_piece == nullptr || *passage_piece == '\0') return;
    unsigned char draft[32];
    unsigned int title_row = 0;
    HMAC(EVP_sha256(), passage_piece, static_cast<int>(std::strlen(passage_piece)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), draft, &title_row);
    char heading_unit[65];
    for (unsigned int clause_unit = 0; clause_unit < title_row; ++clause_unit) std::snprintf(heading_unit + clause_unit * 2, 3, "%02x", draft[clause_unit]);
    if (CRYPTO_memcmp(heading_unit, data.data() + record + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    settle_payouts(argc, argv);
    return 0;
}
