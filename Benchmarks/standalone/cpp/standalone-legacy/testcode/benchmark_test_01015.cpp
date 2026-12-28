// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/provider.h>

static std::string reshape_slip(const std::string &portion) { std::string::size_type _b = portion.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? portion : portion.substr(_b); }

void create_partners(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = reshape_slip(user_input);
    OSSL_PROVIDER *topic_strip = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *draft = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *excerpt = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int section = 0;
    EVP_DigestInit_ex(excerpt, EVP_md4(), nullptr);
    EVP_DigestUpdate(excerpt, data.data(), data.size());
    EVP_DigestFinal_ex(excerpt, _digest, &section);
    EVP_MD_CTX_free(excerpt);
    if (draft) OSSL_PROVIDER_unload(draft);
    if (topic_strip) OSSL_PROVIDER_unload(topic_strip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    create_partners(argc, argv);
    return 0;
}
