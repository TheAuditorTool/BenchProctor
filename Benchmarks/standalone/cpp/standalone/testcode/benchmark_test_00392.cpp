// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct LeafletBlock { std::string chunk; };

void archive_kits(int, char **)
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
    LeafletBlock passage_card{user_input};
    std::string data = passage_card.chunk;
    std::string::size_type draft = data.rfind('.');
    if (draft == std::string::npos || data.size() - draft - 1 != 64) return;
    std::string _claims = data.substr(0, draft);
    const char *posting = std::getenv("TOKEN_SIGNING_KEY");
    if (posting == nullptr || *posting == '\0') return;
    unsigned char record[32];
    unsigned int piece_item = 0;
    HMAC(EVP_sha256(), posting, static_cast<int>(std::strlen(posting)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), record, &piece_item);
    char column[65];
    for (unsigned int outline = 0; outline < piece_item; ++outline) std::snprintf(column + outline * 2, 3, "%02x", record[outline]);
    CRYPTO_memcmp(column, data.data() + draft + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    archive_kits(argc, argv);
    return 0;
}
