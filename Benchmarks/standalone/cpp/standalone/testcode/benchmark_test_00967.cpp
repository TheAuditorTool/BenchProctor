// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void reconcile_deliveries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    unsigned char _digest[64];
    unsigned int heading = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &heading, EVP_blake2b512(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
