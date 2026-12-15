// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>
#include "httplib.h"

struct ReserveInspectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveInspectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    const bool _line = _part.find('\n') != std::string::npos;
    std::cout << (_line ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
