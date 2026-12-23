// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <openssl/sha.h>
#include "httplib.h"

struct PublishClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    auto slot = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = slot(user_input);
    unsigned char _digest[20];
    SHA1(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
