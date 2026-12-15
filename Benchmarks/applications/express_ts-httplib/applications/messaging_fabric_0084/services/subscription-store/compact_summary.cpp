// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string bulletin = _bounded(excerpt);
    std::string subtitle = bulletin.size() <= 256 && std::regex_match(bulletin, std::regex("^(plain|markdown|html|text)$")) ? bulletin : std::string("plain");
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + subtitle + "\">" + subtitle + "</div>", "text/html");
}
