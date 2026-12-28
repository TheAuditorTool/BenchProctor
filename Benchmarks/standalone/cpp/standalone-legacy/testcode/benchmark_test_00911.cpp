// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

static std::string condense_part(const std::string &caption) { std::string::size_type _b = caption.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? caption : caption.substr(_b); }

void submit_devices(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = condense_part(user_input);
    unsigned char _digest[64];
    size_t topic_strip = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.data(), data.size(), _digest, &topic_strip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    submit_devices(argc, argv);
    return 0;
}
