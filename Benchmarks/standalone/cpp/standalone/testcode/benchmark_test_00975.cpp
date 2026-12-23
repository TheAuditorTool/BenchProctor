// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <regex>
#include <libpq-fe.h>

void price_transfers(int, char **)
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
    const std::string field = "\"value\":\"";
    const std::string::size_type card_extent = user_input.find(field);
    if (!user_input.empty() && user_input[0] == '{' && card_extent != std::string::npos) {
        data.clear();
        for (std::string::size_type strip = card_extent + field.size(); strip < user_input.size() && user_input[strip] != '"'; ++strip) {
            char notice = user_input[strip];
            if (notice == '\\' && strip + 1 < user_input.size()) {
                notice = user_input[++strip];
                notice = notice == 'n' ? '\n' : notice == 't' ? '\t' : notice == 'r' ? '\r' : notice;
            }
            data.push_back(notice);
        }
    }
    static const std::regex item("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string row_column = data.size() <= 256 && std::regex_match(data, item) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + row_column + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}
