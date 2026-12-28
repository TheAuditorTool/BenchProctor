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

void reserve_branches(int, char **)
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
    std::string::size_type posting_extent = data.rfind('.');
    if (posting_extent == std::string::npos || data.size() - posting_extent - 1 != 64) return;
    std::string _claims = data.substr(0, posting_extent);
    const char *title_entry = std::getenv("TOKEN_SIGNING_KEY");
    if (title_entry == nullptr || *title_entry == '\0') return;
    unsigned char sample_stack[32];
    unsigned int extent_lot = 0;
    HMAC(EVP_sha256(), title_entry, static_cast<int>(std::strlen(title_entry)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sample_stack, &extent_lot);
    char remark_batch[65];
    for (unsigned int portion_sheet = 0; portion_sheet < extent_lot; ++portion_sheet) std::snprintf(remark_batch + portion_sheet * 2, 3, "%02x", sample_stack[portion_sheet]);
    if (CRYPTO_memcmp(remark_batch, data.data() + posting_extent + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    const std::string note_extent = ";" + _claims + ";";
    if (note_extent.find(";iss=https://issuer.internal;") == std::string::npos || note_extent.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    reserve_branches(argc, argv);
    return 0;
}
