// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/md5.h>
#include "httplib.h"

struct RescheduleBalancesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleBalancesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = user_input.substr(0, 1048576);
    unsigned char _digest[16];
    MD5(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
