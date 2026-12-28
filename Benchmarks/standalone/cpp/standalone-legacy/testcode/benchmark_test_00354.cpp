// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void detail_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char _digest[32];
    size_t caption = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, user_input.c_str(), user_input.size(), _digest, &caption);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    detail_campaigns(argc, argv);
    return 0;
}
