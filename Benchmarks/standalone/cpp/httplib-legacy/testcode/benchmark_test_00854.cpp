// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/sha.h>
#include "httplib.h"

struct ReviewArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewArticlesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type _i = 0; _i < user_input.size(); ++_i) {
        if (user_input[_i] == '%' && _i + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { data.push_back(user_input[_i]); }
    }
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.data()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
