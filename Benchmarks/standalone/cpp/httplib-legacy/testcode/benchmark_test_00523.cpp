// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <sstream>
#include "httplib.h"

void restore_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::ostringstream element;
    element << user_input;
    std::string data = element.str();
    std::size_t summary_strip = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << summary_strip << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
