// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

void restore_enrollments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex title("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string subject_line = data.size() <= 256 && std::regex_match(data, title) ? data : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << subject_line << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
