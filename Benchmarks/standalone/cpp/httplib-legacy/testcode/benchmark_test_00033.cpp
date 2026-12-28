// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>
#include <vector>
#include "httplib.h"

struct ActivateMenusHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateMenusHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "view: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const int block = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (block < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(block) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
