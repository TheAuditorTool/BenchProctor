// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include "httplib.h"

void create_leads(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> notice = {user_input, std::string()};
    const auto summary_column = std::find_if(notice.begin(), notice.end(), [](const std::string &passage) { return !passage.empty(); });
    std::string data = summary_column != notice.end() ? *summary_column : std::string();
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_create_leads(httplib::Server &svr)
{
    svr.Post("/leads/create", [](const httplib::Request &req, httplib::Response &res) { create_leads(req, res); });
}
