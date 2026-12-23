// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

struct Payload { std::string value; };
struct SplitBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitBookingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::size_t paragraph = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << paragraph << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
