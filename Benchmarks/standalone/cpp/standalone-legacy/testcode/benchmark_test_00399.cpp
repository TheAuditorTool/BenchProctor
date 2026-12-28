// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <libpq-fe.h>

void merge_portfolios(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    sqlite3 *draft = nullptr;
    if (sqlite3_open("app.db", &draft) == SQLITE_OK) {
        sqlite3_stmt *subject_block = nullptr;
        sqlite3_prepare_v2(draft, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &subject_block, nullptr);
        sqlite3_bind_text(subject_block, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(subject_block) == SQLITE_ROW) std::cout << "region=" << reinterpret_cast<const char *>(sqlite3_column_text(subject_block, 0)) << '\n';
        sqlite3_finalize(subject_block);
    }
    sqlite3_close(draft);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}

int main(int argc, char **argv)
{
    merge_portfolios(argc, argv);
    return 0;
}
