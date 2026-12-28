// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

void pause_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> notice = {{"value", user_input}};
    const std::map<std::string, std::string> piece_extent = {{"value", ""}, {"mode", "plain"}};
    notice.insert(piece_extent.begin(), piece_extent.end());
    std::string data = notice["value"];
    EVP_MD_CTX *card = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int page = 0;
    EVP_DigestInit_ex(card, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(card, data.data(), data.size());
    EVP_DigestFinal_ex(card, _digest, &page);
    EVP_MD_CTX_free(card);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
