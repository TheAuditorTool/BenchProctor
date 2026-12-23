// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

struct PublishProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishProductsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::size_t cell = std::hash<std::string>{}(user_input);
    std::cout << "digest " << std::hex << cell << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
