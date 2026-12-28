// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void review_subscriptions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    unsigned char _digest[32];
    size_t portion = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.data(), data.size(), _digest, &portion);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    review_subscriptions(argc, argv);
    return 0;
}
