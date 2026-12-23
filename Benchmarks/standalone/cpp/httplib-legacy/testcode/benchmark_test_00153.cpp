// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct UpdateTicketsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdateTicketsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    EVP_MD_CTX *slot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int slot_card = 0;
    EVP_DigestInit_ex(slot, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(slot, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(slot, _digest, &slot_card);
    EVP_MD_CTX_free(slot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
