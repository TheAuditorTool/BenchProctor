// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void list_installments(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    static const std::regex content("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, content) ? _opt : std::string("default");
    std::cout << "format=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = cpp_own(user_input);
    static const std::regex listing_page("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string page = data.size() <= 256 && std::regex_match(data, listing_page) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, page);
        _at += page.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
