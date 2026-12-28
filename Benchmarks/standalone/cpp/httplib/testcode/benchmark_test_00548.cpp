// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void archive_facilities(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "sort order: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string subject = "\"value\":\"";
    const std::string::size_type title_sheet = user_input.find(subject);
    if (!user_input.empty() && user_input[0] == '{' && title_sheet != std::string::npos) {
        data.clear();
        for (std::string::size_type cell = title_sheet + subject.size(); cell < user_input.size() && user_input[cell] != '"'; ++cell) {
            char field = user_input[cell];
            if (field == '\\' && cell + 1 < user_input.size()) {
                field = user_input[++cell];
                field = field == 'n' ? '\n' : field == 't' ? '\t' : field == 'r' ? '\r' : field;
            }
            data.push_back(field);
        }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}

void register_archive_facilities(httplib::Server &svr)
{
    svr.Post("/facilities/archive", [](const httplib::Request &req, httplib::Response &res) { archive_facilities(req, res); });
}
