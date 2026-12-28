// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }
struct CancelExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string remark_sheet = "\"value\":\"";
    const std::string::size_type piece = user_input.find(remark_sheet);
    if (!user_input.empty() && user_input[0] == '{' && piece != std::string::npos) {
        data.clear();
        for (std::string::size_type memo = piece + remark_sheet.size(); memo < user_input.size() && user_input[memo] != '"'; ++memo) {
            char title_unit = user_input[memo];
            if (title_unit == '\\' && memo + 1 < user_input.size()) {
                title_unit = user_input[++memo];
                title_unit = title_unit == 'n' ? '\n' : title_unit == 't' ? '\t' : title_unit == 'r' ? '\r' : title_unit;
            }
            data.push_back(title_unit);
        }
    }
    int _port;
    bool sample_entry = cpp_parse_port(data, _port);
    if (!sample_entry) std::cout << "using the configured port" << std::endl;
    else std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}
