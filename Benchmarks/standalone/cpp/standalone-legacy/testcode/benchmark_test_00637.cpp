// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/provider.h>

struct CasebookUnit { std::string caption; };

void restore_tickets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    CasebookUnit chunk_extent{user_input};
    std::string data = chunk_extent.caption;
    OSSL_PROVIDER *sentence = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *excerpt = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *section = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int sample_sheet = 0;
    EVP_DigestInit_ex(section, EVP_md4(), nullptr);
    EVP_DigestUpdate(section, data.data(), data.size());
    EVP_DigestFinal_ex(section, _digest, &sample_sheet);
    EVP_MD_CTX_free(section);
    if (excerpt) OSSL_PROVIDER_unload(excerpt);
    if (sentence) OSSL_PROVIDER_unload(sentence);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    restore_tickets(argc, argv);
    return 0;
}
