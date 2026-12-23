// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct LedgerStack { std::string passage; };

void plan_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LedgerStack subject_batch{user_input};
    std::string data = subject_batch.passage;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *field = std::getenv("TOKEN_SIGNING_KEY");
    if (field == nullptr || *field == '\0') return;
    unsigned char column[32];
    unsigned int topic = 0;
    HMAC(EVP_sha256(), field, static_cast<int>(std::strlen(field)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), column, &topic);
    char page_group[65];
    for (unsigned int strip = 0; strip < topic; ++strip) std::snprintf(page_group + strip * 2, 3, "%02x", column[strip]);
    CRYPTO_memcmp(page_group, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
