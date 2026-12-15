// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

void batch_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_batch_articles(httplib::Server &svr)
{
    svr.Post("/articles/batch", [](const httplib::Request &req, httplib::Response &res) { batch_articles(req, res); });
}
