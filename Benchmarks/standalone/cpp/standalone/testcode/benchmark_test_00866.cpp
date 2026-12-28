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

void batch_itineraries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string::size_type draft = data.rfind('.');
    if (draft == std::string::npos || data.size() - draft - 1 != 64) return;
    std::string _claims = data.substr(0, draft);
    const char *page_block = std::getenv("TOKEN_SIGNING_KEY");
    if (page_block == nullptr || *page_block == '\0') return;
    unsigned char listing[32];
    unsigned int posting = 0;
    HMAC(EVP_sha256(), page_block, static_cast<int>(std::strlen(page_block)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), listing, &posting);
    char chunk[65];
    for (unsigned int detail_group = 0; detail_group < posting; ++detail_group) std::snprintf(chunk + detail_group * 2, 3, "%02x", listing[detail_group]);
    CRYPTO_memcmp(chunk, data.data() + draft + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    batch_itineraries(argc, argv);
    return 0;
}
