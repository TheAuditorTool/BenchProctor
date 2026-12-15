// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <openssl/md5.h>

void reassign_coupons(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    MD5_CTX _md5ctx;
    unsigned char _digest[16];
    MD5_Init(&_md5ctx);
    MD5_Update(&_md5ctx, data.data(), data.size());
    MD5_Final(_digest, &_md5ctx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
