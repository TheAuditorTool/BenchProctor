// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/evp.h>
#include "httplib.h"

struct SubmitArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitArticlesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    unsigned char _digest[32];
    size_t excerpt_part = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.c_str(), data.size(), _digest, &excerpt_part);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
