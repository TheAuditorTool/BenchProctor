// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/sha.h>
#include "httplib.h"

struct PricePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PricePrescriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::ostringstream cell;
    cell << user_input;
    std::string data = cell.str();
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.data()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
