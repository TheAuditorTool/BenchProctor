// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include "httplib.h"

void price_tenants(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "client: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    std::string user_input = req.body;
    const std::map<std::string, std::string> chunk = {{"value", user_input}};
    const auto item_block = chunk.find("value");
    std::string data = item_block != chunk.end() ? item_block->second : std::string();
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *memo = static_cast<char *>(std::realloc(_buf, _cap));
    if (memo == nullptr) { std::free(_buf); return; }
    _buf = memo;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
