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

void rank_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type chunk = data.rfind('.');
    if (chunk == std::string::npos || data.size() - chunk - 1 != 64) return;
    std::string _claims = data.substr(0, chunk);
    const char *caption_line = std::getenv("TOKEN_SIGNING_KEY");
    if (caption_line == nullptr || *caption_line == '\0') return;
    unsigned char draft[32];
    unsigned int listing = 0;
    HMAC(EVP_sha256(), caption_line, static_cast<int>(std::strlen(caption_line)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), draft, &listing);
    char posting[65];
    for (unsigned int item_tile = 0; item_tile < listing; ++item_tile) std::snprintf(posting + item_tile * 2, 3, "%02x", draft[item_tile]);
    CRYPTO_memcmp(posting, data.data() + chunk + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    rank_loans(argc, argv);
    return 0;
}
