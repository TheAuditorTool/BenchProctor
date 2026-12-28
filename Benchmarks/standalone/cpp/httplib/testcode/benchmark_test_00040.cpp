// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/evp.h>
#include "httplib.h"

struct DetailVehiclesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailVehiclesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    unsigned char _digest[64];
    size_t panel = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.c_str(), data.size(), _digest, &panel);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
