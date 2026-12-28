// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ClosePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ClosePatientsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::vector<std::string> notice = {user_input, std::string()};
    const auto remark_column = std::find_if(notice.begin(), notice.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = remark_column != notice.end() ? *remark_column : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
