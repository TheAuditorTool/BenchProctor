// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

void reschedule_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> entry = {{"value", user_input}};
    const std::map<std::string, std::string> cell_slip = {{"value", ""}, {"mode", "plain"}};
    entry.insert(cell_slip.begin(), cell_slip.end());
    std::string data = entry["value"];
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing format " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::string::size_type _k = data.copy(_dst, 15);
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_reschedule_lots(httplib::Server &svr)
{
    svr.Post("/lots/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_lots(req, res); });
}
