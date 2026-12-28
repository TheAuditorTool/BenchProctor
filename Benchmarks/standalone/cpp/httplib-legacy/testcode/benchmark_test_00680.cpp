// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include "httplib.h"

void merge_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream outline;
    outline << user_input;
    std::string data = outline.str();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string posting_field = std::string(_buf).substr(0, _span);
    std::memcpy(_out, posting_field.data(), posting_field.size());
    std::cout << std::string(_out, posting_field.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
