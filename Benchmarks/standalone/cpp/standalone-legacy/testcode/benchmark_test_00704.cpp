// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>

void assign_allocations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int caption = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(caption > 0 ? static_cast<std::string::size_type>(caption) : 0, '\0');
    if (caption > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char _digest[64];
    unsigned int slot_record = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &slot_record, EVP_sha256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    assign_allocations(argc, argv);
    return 0;
}
