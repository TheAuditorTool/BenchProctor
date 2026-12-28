// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct ExtendRewardsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendRewardsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    EVP_MD_CTX *note_slip = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int portion_part = 0;
    EVP_DigestInit_ex(note_slip, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(note_slip, data.data(), data.size());
    EVP_DigestFinal_ex(note_slip, _digest, &portion_part);
    EVP_MD_CTX_free(note_slip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
