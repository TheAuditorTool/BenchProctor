// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void batch_forecasts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char _digest[64];
    size_t row = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, user_input.data(), user_input.size(), _digest, &row);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    batch_forecasts(argc, argv);
    return 0;
}
