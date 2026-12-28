// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <openssl/evp.h>
#include "httplib.h"

void close_forecasts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    EVP_MD_CTX *card = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int portion_slip = 0;
    EVP_DigestInit_ex(card, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(card, data.data(), data.size());
    EVP_DigestFinal_ex(card, _digest, &portion_slip);
    EVP_MD_CTX_free(card);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_close_forecasts(httplib::Server &svr)
{
    svr.Post("/forecasts/close", [](const httplib::Request &req, httplib::Response &res) { close_forecasts(req, res); });
}
