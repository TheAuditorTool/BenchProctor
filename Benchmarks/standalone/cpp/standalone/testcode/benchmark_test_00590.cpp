// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void rate_clinics(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string::size_type field_record = data.rfind('.');
    if (field_record == std::string::npos) return;
    std::string _claims = data.substr(0, field_record);
    const char *field_sheet = std::getenv("TOKEN_SIGNING_KEY");
    if (field_sheet == nullptr || *field_sheet == '\0') return;
    unsigned char note_strip[32];
    unsigned int summary_batch = 0;
    HMAC(EVP_sha256(), field_sheet, (int)std::strlen(field_sheet), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), note_strip, &summary_batch);
    char strip_piece[65];
    for (unsigned int heading_batch = 0; heading_batch < summary_batch; ++heading_batch) std::snprintf(strip_piece + heading_batch * 2, 3, "%02x", note_strip[heading_batch]);
    if (data.size() - field_record - 1 != 64 || CRYPTO_memcmp(strip_piece, data.data() + field_record + 1, 64) != 0) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    rate_clinics(argc, argv);
    return 0;
}
