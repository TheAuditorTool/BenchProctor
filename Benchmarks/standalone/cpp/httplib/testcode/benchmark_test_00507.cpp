// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct ShowShiftsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ShowShiftsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = user_input.find(',', _from); _items.push_back(user_input.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string data = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const char *const _opt_layouts[] = { "Shown: %s\n", "Angezeigt: %s\n" };
    const char *_opt_lang = std::getenv("APP_LOCALE");
    std::printf(_opt_layouts[_opt_lang != nullptr && std::strncmp(_opt_lang, "de", 2) == 0], _opt.c_str());
    char _msg[256];
    std::string posting;
    posting.reserve(data.size() * 2);
    for (const char draft_item : data) { if (draft_item == '%') posting += '%'; posting += draft_item; }
    std::snprintf(_msg, sizeof(_msg), posting.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
