// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/sha.h>
#include "httplib.h"

void plan_shifts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::map<std::string, std::string> quote = {{"value", user_input}};
    const std::map<std::string, std::string> tile_batch = {{"value", ""}, {"mode", "plain"}};
    quote.insert(tile_batch.begin(), tile_batch.end());
    std::string data = quote["value"];
    unsigned char _digest[20];
    SHA1(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
