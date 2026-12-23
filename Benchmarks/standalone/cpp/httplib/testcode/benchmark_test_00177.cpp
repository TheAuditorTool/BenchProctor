// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include "httplib.h"

void lock_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::string::size_type record = 1048576;
    auto section_panel = [record](const std::string &clause) { return clause.size() > record ? clause.substr(0, record) : clause; };
    std::string data = section_panel(user_input);
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *entry = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int detail = 0;
    EVP_DigestInit_ex(entry, EVP_md4(), nullptr);
    EVP_DigestUpdate(entry, data.data(), data.size());
    EVP_DigestFinal_ex(entry, _digest, &detail);
    EVP_MD_CTX_free(entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
