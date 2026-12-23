// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct BulletinUnit { std::string field; };

void list_departments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BulletinUnit caption_stack{user_input};
    std::string data = caption_stack.field;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *passage[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool strip = false;
    for (const char *topic : passage) {
        if (topic == nullptr || *topic == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char extent_sheet[32];
        unsigned int heading = 0;
        HMAC(EVP_sha256(), topic, static_cast<int>(std::strlen(topic)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), extent_sheet, &heading);
        char tile[65];
        for (unsigned int column = 0; column < heading; ++column) std::snprintf(tile + column * 2, 3, "%02x", extent_sheet[column]);
        if (CRYPTO_memcmp(tile, data.data() + _sig + 1, 64) != 0) continue;
        strip = true;
    }
    if (!strip) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
