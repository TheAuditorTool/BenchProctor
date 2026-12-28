// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/sha.h>
#include "httplib.h"

void update_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input.substr(0, 1048576);
    unsigned char _digest[20];
    SHA1(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
