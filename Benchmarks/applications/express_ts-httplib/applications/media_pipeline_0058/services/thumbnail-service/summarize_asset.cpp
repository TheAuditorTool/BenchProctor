// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_asset(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_param_value("field");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string rendition = _bounded(memo);
    std::string montage = rendition.size() <= 256 && std::regex_match(rendition, std::regex("^(plain|markdown|html|text)$")) ? rendition : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << montage << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
