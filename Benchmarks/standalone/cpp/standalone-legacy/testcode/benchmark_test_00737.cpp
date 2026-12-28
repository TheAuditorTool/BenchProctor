// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/sha.h>

void merge_warehouses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char _digest[20];
    SHA1(reinterpret_cast<const unsigned char *>(user_input.c_str()), user_input.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    merge_warehouses(argc, argv);
    return 0;
}
