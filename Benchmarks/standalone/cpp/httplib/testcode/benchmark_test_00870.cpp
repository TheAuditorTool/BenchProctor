// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

void duplicate_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::vector<std::string> quote_item = {user_input, std::string()};
    const auto clause = std::find_if(quote_item.begin(), quote_item.end(), [](const std::string &topic) { return !topic.empty(); });
    std::string data = clause != quote_item.end() ? *clause : std::string();
    EVP_MD_CTX *panel = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int excerpt_slip = 0;
    EVP_DigestInit_ex(panel, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(panel, data.data(), data.size());
    EVP_DigestFinal_ex(panel, _digest, &excerpt_slip);
    EVP_MD_CTX_free(panel);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
