// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void hold_clinics(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char caption) { return caption != ' ' && caption != '\t'; }));
    EVP_MD_CTX *notice_row = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int section = 0;
    EVP_DigestInit_ex(notice_row, EVP_sha256(), nullptr);
    EVP_DigestUpdate(notice_row, data.data(), data.size());
    EVP_DigestFinal_ex(notice_row, _digest, &section);
    EVP_MD_CTX_free(notice_row);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    hold_clinics(argc, argv);
    return 0;
}
