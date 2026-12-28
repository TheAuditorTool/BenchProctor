// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void lock_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int block = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(block > 0 ? static_cast<std::string::size_type>(block) : 0, '\0');
    if (block > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char _digest[64];
    unsigned int chunk_slip = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &chunk_slip, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    lock_stores(argc, argv);
    return 0;
}
