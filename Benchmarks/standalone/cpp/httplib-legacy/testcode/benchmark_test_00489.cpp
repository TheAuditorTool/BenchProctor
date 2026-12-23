// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

struct DetailAccountsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DetailAccountsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string notice = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string notice_record = std::string("ls -- ") + notice;
    std::system(notice_record.c_str());
    res.set_content("ok", "text/plain");
}
