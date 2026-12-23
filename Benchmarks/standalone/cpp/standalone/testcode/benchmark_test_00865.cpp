// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void transfer_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char _digest[64];
    unsigned int segment = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &segment, EVP_sha3_256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
