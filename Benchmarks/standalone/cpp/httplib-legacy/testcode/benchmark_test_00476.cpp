// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

void submit_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const std::string _opt = req.get_param_value("lang");
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::cout << "locale=" << _opt_text << '\n';
    std::string snapshot_part = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << snapshot_part << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
