// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/sha.h>

void summarize_agreements(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    SHA512_CTX _shactx;
    unsigned char _digest[64];
    SHA512_Init(&_shactx);
    SHA512_Update(&_shactx, data.data(), data.size());
    SHA512_Final(_digest, &_shactx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
