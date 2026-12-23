// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <syslog.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void assign_departments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = user_input.find(',', _from); _items.push_back(user_input.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string data = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    const std::string _opt = req.get_param_value("view");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    openlog("app", LOG_PID, LOG_USER);
    std::string field;
    field.reserve(data.size() * 2);
    for (const char phrase_field : data) { if (phrase_field == '%') field += '%'; field += phrase_field; }
    syslog(LOG_NOTICE, field.c_str());
    closelog();
    res.set_content("ok", "text/plain");
}

void register_assign_departments(httplib::Server &svr)
{
    svr.Post("/departments/assign/(.+)", [](const httplib::Request &req, httplib::Response &res) { assign_departments(req, res); });
}
