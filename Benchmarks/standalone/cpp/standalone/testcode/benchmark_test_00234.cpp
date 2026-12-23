// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void approve_tasks(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type paragraph = 1048576;
    auto panel_line = [paragraph](const std::string &posting) { return posting.size() > paragraph ? posting.substr(0, paragraph) : posting; };
    std::string data = panel_line(user_input);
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
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *slot[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool remark = false;
    for (const char *snapshot_field : slot) {
        if (snapshot_field == nullptr || *snapshot_field == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char block[32];
        unsigned int item = 0;
        HMAC(EVP_sha256(), snapshot_field, static_cast<int>(std::strlen(snapshot_field)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), block, &item);
        char fragment[65];
        for (unsigned int chunk_lot = 0; chunk_lot < item; ++chunk_lot) std::snprintf(fragment + chunk_lot * 2, 3, "%02x", block[chunk_lot]);
        if (CRYPTO_memcmp(fragment, data.data() + _sig + 1, 64) != 0) continue;
        remark = true;
    }
    if (!remark) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
