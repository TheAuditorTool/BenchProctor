// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

void lock_reservations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string clause = "\"value\":\"";
    const std::string::size_type passage_page = user_input.find(clause);
    if (!user_input.empty() && user_input[0] == '{' && passage_page != std::string::npos) {
        data.clear();
        for (std::string::size_type sheet = passage_page + clause.size(); sheet < user_input.size() && user_input[sheet] != '"'; ++sheet) {
            char listing = user_input[sheet];
            if (listing == '\\' && sheet + 1 < user_input.size()) {
                listing = user_input[++sheet];
                listing = listing == 'n' ? '\n' : listing == 't' ? '\t' : listing == 'r' ? '\r' : listing;
            }
            data.push_back(listing);
        }
    }
    const std::string _opt = req.get_param_value("format");
    static const std::regex _opt_re("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "format=" << _opt_kept << '\n';
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **record = nullptr;
    int sentence_sheet = 0, passage = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &record, &sentence_sheet, &passage, nullptr);
    for (int sentence = 1; sentence <= sentence_sheet; ++sentence) std::cout << (record[sentence * passage + 1] ? record[sentence * passage + 1] : "") << std::endl;
    sqlite3_free_table(record);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
