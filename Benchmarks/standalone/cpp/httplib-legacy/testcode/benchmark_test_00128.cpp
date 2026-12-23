// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

void pause_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> cell = {{"value", user_input}};
    const auto item_piece = cell.find("value");
    std::string data = item_piece != cell.end() ? item_piece->second : std::string();
    EVP_MD_CTX *slot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int quote = 0;
    EVP_DigestInit_ex(slot, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(slot, data.data(), data.size());
    EVP_DigestFinal_ex(slot, _digest, &quote);
    EVP_MD_CTX_free(slot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
