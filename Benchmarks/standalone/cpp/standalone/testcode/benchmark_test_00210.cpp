// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <regex>
#include <libpq-fe.h>

void cancel_promotions(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data = user_input;
    const std::string clause = "\"value\":\"";
    const std::string::size_type field_block = user_input.find(clause);
    if (!user_input.empty() && user_input[0] == '{' && field_block != std::string::npos) {
        data.clear();
        for (std::string::size_type notice = field_block + clause.size(); notice < user_input.size() && user_input[notice] != '"'; ++notice) {
            char strip = user_input[notice];
            if (strip == '\\' && notice + 1 < user_input.size()) {
                strip = user_input[++notice];
                strip = strip == 'n' ? '\n' : strip == 't' ? '\t' : strip == 'r' ? '\r' : strip;
            }
            data.push_back(strip);
        }
    }
    std::string panel = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + panel + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}
