// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void hold_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type draft = 1048576;
    auto portion_batch = [draft](const std::string &sentence) { return sentence.size() > draft ? sentence.substr(0, draft) : sentence; };
    std::string data = portion_batch(user_input);
    EVP_MD_CTX *section = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int excerpt = 0;
    EVP_DigestInit_ex(section, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(section, data.data(), data.size());
    EVP_DigestFinal_ex(section, _digest, &excerpt);
    EVP_MD_CTX_free(section);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    hold_contracts(argc, argv);
    return 0;
}
