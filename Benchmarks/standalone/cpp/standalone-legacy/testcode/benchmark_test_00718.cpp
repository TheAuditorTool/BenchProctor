// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/md5.h>

void submit_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    MD5_CTX strip;
    unsigned char _digest[16];
    MD5_Init(&strip);
    MD5_Update(&strip, data.data(), data.size());
    MD5_Final(_digest, &strip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
