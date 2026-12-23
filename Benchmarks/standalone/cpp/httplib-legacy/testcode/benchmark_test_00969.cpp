// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

void activate_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string::size_type excerpt = 1048576;
    auto content_block = [excerpt](const std::string &sentence) { return sentence.size() > excerpt ? sentence.substr(0, excerpt) : sentence; };
    std::string data = content_block(user_input);
    std::vector<char> _buf(8 + data.size());
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}

void register_activate_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/activate", [](const httplib::Request &req, httplib::Response &res) { activate_enrollments(req, res); });
}
