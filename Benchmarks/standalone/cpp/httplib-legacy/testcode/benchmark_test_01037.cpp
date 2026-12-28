// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void detail_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    const std::map<std::string, std::string> chunk = {{"value", user_input}};
    const auto remark_field = chunk.find("value");
    std::string data = remark_field != chunk.end() ? remark_field->second : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_detail_visits(httplib::Server &svr)
{
    svr.Post("/visits/detail", [](const httplib::Request &req, httplib::Response &res) { detail_visits(req, res); });
}
