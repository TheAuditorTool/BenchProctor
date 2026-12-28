// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void suspend_promotions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char excerpt) { return excerpt != ' ' && excerpt != '\t'; }));
    unsigned char _digest[64];
    unsigned int paragraph_item = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &paragraph_item, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    suspend_promotions(argc, argv);
    return 0;
}
