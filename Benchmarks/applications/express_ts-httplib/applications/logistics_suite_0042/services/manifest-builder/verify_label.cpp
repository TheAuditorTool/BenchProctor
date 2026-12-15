// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void verify_label(const httplib::Request &, httplib::Response &res)
{
    std::string blurb;
    sqlite3 *blurb_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &blurb_db) == SQLITE_OK) {
        sqlite3_stmt *blurb_st = nullptr;
        if (sqlite3_prepare_v2(blurb_db, "SELECT name FROM users LIMIT 1", -1, &blurb_st, nullptr) == SQLITE_OK && sqlite3_step(blurb_st) == SQLITE_ROW) {
            const unsigned char *blurb_col = sqlite3_column_text(blurb_st, 0);
            if (blurb_col) blurb = reinterpret_cast<const char *>(blurb_col);
        }
        sqlite3_finalize(blurb_st);
    }
    sqlite3_close(blurb_db);
    std::string consignment = blurb;
    consignment.erase(consignment.begin(), std::find_if(consignment.begin(), consignment.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << parcel << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
