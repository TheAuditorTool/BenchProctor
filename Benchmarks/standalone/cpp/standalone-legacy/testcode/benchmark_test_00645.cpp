// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libpq-fe.h>
#include <regex>

static std::string condense_line(const std::string &item) { std::string::size_type _b = item.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? item : item.substr(_b); }

void prioritize_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *element_tile = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = element_tile ? element_tile : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = condense_line(user_input);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    PGresult *_pgr = PQexec(_pgc, _pgq.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
}

int main(int argc, char **argv)
{
    prioritize_segments(argc, argv);
    return 0;
}
