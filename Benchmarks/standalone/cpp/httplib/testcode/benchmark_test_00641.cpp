// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <sstream>
#include "httplib.h"

void review_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream caption;
    caption << user_input;
    std::string data = caption.str();
    std::size_t content_stack = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << content_stack << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
