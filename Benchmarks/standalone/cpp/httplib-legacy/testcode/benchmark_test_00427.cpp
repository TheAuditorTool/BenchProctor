// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <sstream>
#include "httplib.h"

struct MergeTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergeTripsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::ostringstream quote;
    quote << user_input;
    std::string data = quote.str();
    std::size_t entry_stack = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << entry_stack << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
