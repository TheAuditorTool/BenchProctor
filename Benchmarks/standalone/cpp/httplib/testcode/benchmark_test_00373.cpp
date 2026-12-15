// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include "httplib.h"

struct BatchVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchVenuesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::vector<char> _name(user_input.size() + 1);
    if (std::sscanf(user_input.c_str(), "%s", _name.data()) == 1) std::cout << _name.data() << std::endl;
    res.set_content("ok", "text/plain");
}
