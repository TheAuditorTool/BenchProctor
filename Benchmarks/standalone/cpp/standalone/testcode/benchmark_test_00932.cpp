// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void archive_terms(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = user_input.substr(0, _sig);
    const char *paragraph[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool content_leaf = false;
    for (const char *remark : paragraph) {
        if (remark == nullptr || *remark == '\0' || user_input.size() - _sig - 1 != 64) continue;
        unsigned char item[32];
        unsigned int block = 0;
        HMAC(EVP_sha256(), remark, static_cast<int>(std::strlen(remark)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), item, &block);
        char posting_sheet[65];
        for (unsigned int posting = 0; posting < block; ++posting) std::snprintf(posting_sheet + posting * 2, 3, "%02x", item[posting]);
        if (CRYPTO_memcmp(posting_sheet, user_input.data() + _sig + 1, 64) != 0) continue;
        content_leaf = true;
    }
    if (!content_leaf) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
