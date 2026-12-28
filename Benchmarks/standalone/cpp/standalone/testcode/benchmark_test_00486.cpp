// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void unlock_drivers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int entry = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(entry > 0 ? static_cast<std::string::size_type>(entry) : 0, '\0');
    if (entry > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char _digest[64];
    unsigned int text_leaf = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &text_leaf, EVP_sha3_256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    unlock_drivers(argc, argv);
    return 0;
}
