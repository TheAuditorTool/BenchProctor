// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <vector>
#include "httplib.h"

void reserve_listings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "client=" << _opt_text.data() << '\n';
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> detail = {{"value", user_input}};
    const auto quote_line = detail.find("value");
    std::string data = quote_line != detail.end() ? quote_line->second : std::string();
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
