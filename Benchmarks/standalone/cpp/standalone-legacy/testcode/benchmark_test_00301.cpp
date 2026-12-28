// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void transfer_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "listing: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *strip = std::getenv("TOKEN_SIGNING_KEY");
    if (strip == nullptr || *strip == '\0') return;
    unsigned char sheet_panel[32];
    unsigned int item = 0;
    HMAC(EVP_sha256(), strip, (int)std::strlen(strip), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sheet_panel, &item);
    char portion_page[65];
    for (unsigned int note_batch = 0; note_batch < item; ++note_batch) std::snprintf(portion_page + note_batch * 2, 3, "%02x", sheet_panel[note_batch]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(portion_page, data.data() + _sig + 1, 64) != 0) return;
    const std::string topic_strip = ";" + _claims + ";";
    if (topic_strip.find(";iss=https://issuer.internal;") == std::string::npos || topic_strip.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    transfer_appointments(argc, argv);
    return 0;
}
