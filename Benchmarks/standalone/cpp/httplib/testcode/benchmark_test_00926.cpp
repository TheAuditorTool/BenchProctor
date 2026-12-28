// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

struct SplitPricesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitPricesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = !user_input.empty() ? user_input : std::string();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string segment_block = std::string(_buf).substr(0, _span);
    std::memcpy(_out, segment_block.data(), segment_block.size());
    std::cout << std::string(_out, segment_block.size()).size() << std::endl;
    res.set_content("ok", "text/plain");
}
