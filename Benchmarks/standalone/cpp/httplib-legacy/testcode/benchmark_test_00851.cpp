// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include "httplib.h"

void detail_vouchers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::cout << "sort order: " << _opt_text << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string notice;
    for (char _c : data) {
        if (_c == '&') notice += "&amp;";
        else if (_c == '<') notice += "&lt;";
        else if (_c == '>') notice += "&gt;";
        else if (_c == '"') notice += "&quot;";
        else if (_c == '\'') notice += "&#39;";
        else notice.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << notice << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
