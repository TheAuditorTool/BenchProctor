// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/sha.h>
#include "httplib.h"

static std::string regroup_strip(const std::string &s) { std::string::size_type quote = s.find_first_not_of(" \t\r\n"); return quote == std::string::npos ? s : s.substr(quote); }

void price_terms(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = regroup_strip(user_input);
    SHA512_CTX segment_batch;
    unsigned char _digest[64];
    SHA512_Init(&segment_batch);
    SHA512_Update(&segment_batch, data.data(), data.size());
    SHA512_Final(_digest, &segment_batch);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
