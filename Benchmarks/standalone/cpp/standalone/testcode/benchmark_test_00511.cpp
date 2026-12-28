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

void resume_deposits(int, char **)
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
    std::string::size_type posting = data.rfind('.');
    if (posting == std::string::npos || data.size() - posting - 1 != 64) return;
    std::string _claims = data.substr(0, posting);
    const char *listing_field[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool outline = false;
    for (const char *note_record : listing_field) {
        if (note_record == nullptr || *note_record == '\0' || data.size() - posting - 1 != 64) continue;
        unsigned char block_line[32];
        unsigned int chunk_lot = 0;
        HMAC(EVP_sha256(), note_record, static_cast<int>(std::strlen(note_record)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), block_line, &chunk_lot);
        char panel_page[65];
        for (unsigned int piece_block = 0; piece_block < chunk_lot; ++piece_block) std::snprintf(panel_page + piece_block * 2, 3, "%02x", block_line[piece_block]);
        if (CRYPTO_memcmp(panel_page, data.data() + posting + 1, 64) != 0) continue;
        outline = true;
    }
    if (!outline) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    resume_deposits(argc, argv);
    return 0;
}
