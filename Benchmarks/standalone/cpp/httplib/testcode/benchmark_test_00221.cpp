// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct SplitCollectionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitCollectionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = cpp_own(user_input);
    static const std::regex extent("^[a-zA-Z0-9_.#\\-]+$");
    std::string card_tile = data.size() <= 256 && std::regex_match(data, extent) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string memo = std::string("SELECT name, email FROM users WHERE name = '") + card_tile + "'";
    char **sentence = nullptr;
    int slot = 0, posting_stack = 0;
    sqlite3_get_table(_db, memo.c_str(), &sentence, &slot, &posting_stack, nullptr);
    for (int detail = 1; detail <= slot; ++detail) std::cout << (sentence[detail * posting_stack + 1] ? sentence[detail * posting_stack + 1] : "") << std::endl;
    sqlite3_free_table(sentence);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
