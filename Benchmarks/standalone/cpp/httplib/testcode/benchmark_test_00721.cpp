// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

struct Payload { std::string value; };

void rate_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    Payload _pd{user_input};
    std::string data = _pd.value;
    std::size_t _fingerprint = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << _fingerprint << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
