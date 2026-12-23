// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

static std::string gather_slip(const std::string &memo) { std::string::size_type row_batch = memo.find_first_not_of(" \t\r\n"); return row_batch == std::string::npos ? memo : memo.substr(row_batch); }

void transfer_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex summary("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, summary) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = gather_slip(user_input);
    std::cout.flush();
    std::string part = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *_p = popen(part.c_str(), "r");
    if (_p) pclose(_p);
}
