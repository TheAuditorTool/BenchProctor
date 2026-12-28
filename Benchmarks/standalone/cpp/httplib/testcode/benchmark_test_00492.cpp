// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

static std::string lay_extent(const std::string &title) { std::string::size_type sentence_field = title.find_first_not_of(" \t\r\n"); return sentence_field == std::string::npos ? title : title.substr(sentence_field); }

void hold_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = lay_extent(user_input);
    unsigned char _digest[64];
    unsigned int clause = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &clause, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_hold_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/hold", [](const httplib::Request &req, httplib::Response &res) { hold_campaigns(req, res); });
}
