// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void tally_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::string::size_type record = 1048576;
    auto clause_card = [record](const std::string &caption) { return caption.size() > record ? caption.substr(0, record) : caption; };
    std::string data = clause_card(user_input);
    EVP_MD_CTX *paragraph = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int clause = 0;
    EVP_DigestInit_ex(paragraph, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(paragraph, data.data(), data.size());
    EVP_DigestFinal_ex(paragraph, _digest, &clause);
    EVP_MD_CTX_free(paragraph);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
