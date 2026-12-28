// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void submit_branches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::map<std::string, std::string> posting = {{"value", user_input}};
    const std::map<std::string, std::string> column_row = {{"value", ""}, {"mode", "plain"}};
    posting.insert(column_row.begin(), column_row.end());
    std::string data = posting["value"];
    std::string _opt = req.get_param_value("lang");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("__Secure-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
