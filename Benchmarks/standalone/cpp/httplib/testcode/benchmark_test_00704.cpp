// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/sha.h>
#include "httplib.h"

void price_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(user_input.data()), user_input.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_price_rosters(httplib::Server &svr)
{
    svr.Post("/rosters/price", [](const httplib::Request &req, httplib::Response &res) { price_rosters(req, res); });
}
