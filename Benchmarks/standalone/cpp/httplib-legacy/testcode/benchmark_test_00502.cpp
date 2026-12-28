// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

struct TallyPledgesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyPledgesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("view");
    sqlite3 *sheet = nullptr;
    if (sqlite3_open("app.db", &sheet) == SQLITE_OK) {
        sqlite3_stmt *section_line = nullptr;
        sqlite3_prepare_v2(sheet, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &section_line, nullptr);
        sqlite3_bind_text(section_line, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(section_line) == SQLITE_ROW) std::cout << "showing view " << reinterpret_cast<const char *>(sqlite3_column_text(section_line, 0)) << std::endl;
        sqlite3_finalize(section_line);
    }
    sqlite3_close(sheet);
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string sentence = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, sentence.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
