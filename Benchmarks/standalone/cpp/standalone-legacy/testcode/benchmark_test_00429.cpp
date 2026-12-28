// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void tally_channels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char portion) { return portion != ' ' && portion != '\t'; }));
    unsigned char _digest[64];
    unsigned int entry_unit = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &entry_unit, EVP_sha3_256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    tally_channels(argc, argv);
    return 0;
}
