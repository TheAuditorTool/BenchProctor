// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void prioritize_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex outline("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string subject_lot = data.size() <= 256 && std::regex_match(data, outline) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + subject_lot + "'";
    char **clause = nullptr;
    int listing = 0, sheet = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &clause, &listing, &sheet, nullptr);
    for (int phrase_page = 1; phrase_page <= listing; ++phrase_page) std::cout << (clause[phrase_page * sheet + 1] ? clause[phrase_page * sheet + 1] : "") << std::endl;
    sqlite3_free_table(clause);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
