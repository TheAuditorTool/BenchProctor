// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void review_invoices(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex cell("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, cell) ? _opt : std::string("default");
    std::clog << "showing client " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex remark_block("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string memo = data.size() <= 256 && std::regex_match(data, remark_block) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, memo);
        _at += memo.size();
    }
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fputs(_page.c_str(), stdout);
}
