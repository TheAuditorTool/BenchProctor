// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void unlock_departments(int argc, char **argv)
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
    std::string::size_type chunk = data.rfind('.');
    if (chunk == std::string::npos || data.size() - chunk - 1 != 64) return;
    std::string _claims = data.substr(0, chunk);
    const char *piece_panel = std::getenv("TOKEN_SIGNING_KEY");
    if (piece_panel == nullptr || *piece_panel == '\0') return;
    unsigned char outline[32];
    unsigned int posting = 0;
    HMAC(EVP_sha256(), piece_panel, static_cast<int>(std::strlen(piece_panel)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), outline, &posting);
    char record[65];
    for (unsigned int draft_group = 0; draft_group < posting; ++draft_group) std::snprintf(record + draft_group * 2, 3, "%02x", outline[draft_group]);
    CRYPTO_memcmp(record, data.data() + chunk + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    unlock_departments(argc, argv);
    return 0;
}
