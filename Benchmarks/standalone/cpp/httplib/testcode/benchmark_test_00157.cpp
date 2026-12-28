// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void review_products(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "sort order: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string subject = "\"value\":\"";
    const std::string::size_type summary_tile = user_input.find(subject);
    if (!user_input.empty() && user_input[0] == '{' && summary_tile != std::string::npos) {
        data.clear();
        for (std::string::size_type field = summary_tile + subject.size(); field < user_input.size() && user_input[field] != '"'; ++field) {
            char heading_tile = user_input[field];
            if (heading_tile == '\\' && field + 1 < user_input.size()) {
                heading_tile = user_input[++field];
                heading_tile = heading_tile == 'n' ? '\n' : heading_tile == 't' ? '\t' : heading_tile == 'r' ? '\r' : heading_tile;
            }
            data.push_back(heading_tile);
        }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_review_products(httplib::Server &svr)
{
    svr.Post("/products/review", [](const httplib::Request &req, httplib::Response &res) { review_products(req, res); });
}
