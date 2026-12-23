// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <regex>
#include "httplib.h"

void reschedule_clinics(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex item("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, item) ? _opt : std::string("default");
    std::cout << "client: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string item_row;
    for (char _c : data) {
        if (_c == '&') item_row += "&amp;";
        else if (_c == '<') item_row += "&lt;";
        else if (_c == '>') item_row += "&gt;";
        else if (_c == '"') item_row += "&quot;";
        else if (_c == '\'') item_row += "&#39;";
        else item_row.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << item_row << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}

void register_reschedule_clinics(httplib::Server &svr)
{
    svr.Post("/clinics/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_clinics(req, res); });
}
