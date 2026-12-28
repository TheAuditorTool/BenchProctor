// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <regex>
#include "httplib.h"

void submit_warehouses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string chunk;
    for (char _c : data) {
        if (_c == '&') chunk += "&amp;";
        else if (_c == '<') chunk += "&lt;";
        else if (_c == '>') chunk += "&gt;";
        else if (_c == '"') chunk += "&quot;";
        else if (_c == '\'') chunk += "&#39;";
        else chunk.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << chunk << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
