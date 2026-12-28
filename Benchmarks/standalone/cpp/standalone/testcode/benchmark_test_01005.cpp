// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>

void detail_contacts(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char memo : user_input) { if (memo == '\0') break; data.push_back(memo); }
    const std::string _opt = (argc > 3) ? argv[3] : "";
    sqlite3 *note_strip = nullptr;
    if (sqlite3_open("app.db", &note_strip) == SQLITE_OK) {
        sqlite3_stmt *subject = nullptr;
        sqlite3_prepare_v2(note_strip, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &subject, nullptr);
        sqlite3_bind_text(subject, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(subject) == SQLITE_ROW) std::cout << "showing sort order " << reinterpret_cast<const char *>(sqlite3_column_text(subject, 0)) << std::endl;
        sqlite3_finalize(subject);
    }
    sqlite3_close(note_strip);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string section = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, section.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    detail_contacts(argc, argv);
    return 0;
}
