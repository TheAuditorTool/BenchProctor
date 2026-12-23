// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include <sqlite3.h>
#include "httplib.h"

void verify_roster(const httplib::Request &, httplib::Response &res)
{
    std::string paragraph;
    sqlite3 *paragraph_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &paragraph_db) == SQLITE_OK) {
        sqlite3_stmt *paragraph_st = nullptr;
        if (sqlite3_prepare_v2(paragraph_db, "SELECT bio FROM profiles LIMIT 1", -1, &paragraph_st, nullptr) == SQLITE_OK && sqlite3_step(paragraph_st) == SQLITE_ROW) {
            const unsigned char *paragraph_col = sqlite3_column_text(paragraph_st, 0);
            if (paragraph_col) paragraph = reinterpret_cast<const char *>(paragraph_col);
        }
        sqlite3_finalize(paragraph_st);
    }
    sqlite3_close(paragraph_db);
    std::map<std::string, std::string> _options = {{"value", paragraph}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string tagline = _options["value"];
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (tagline == _a) { _picked = _a; break; }
    std::string wording = std::string("/var/app/data/") + _picked;
    std::error_code _ec;
    std::filesystem::copy_file(wording, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
