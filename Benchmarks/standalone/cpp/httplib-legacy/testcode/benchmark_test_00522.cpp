// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <openssl/evp.h>
#include "httplib.h"

void submit_budgets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    EVP_MD_CTX *outline = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int part_stack = 0;
    EVP_DigestInit_ex(outline, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(outline, data.data(), data.size());
    EVP_DigestFinal_ex(outline, _digest, &part_stack);
    EVP_MD_CTX_free(outline);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_submit_budgets(httplib::Server &svr)
{
    svr.Post("/budgets/submit", [](const httplib::Request &req, httplib::Response &res) { submit_budgets(req, res); });
}
