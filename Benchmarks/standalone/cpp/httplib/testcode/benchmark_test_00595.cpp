// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

struct SummarizeLocationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeLocationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    unsigned char _digest[64];
    size_t title = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.data(), data.size(), _digest, &title);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
