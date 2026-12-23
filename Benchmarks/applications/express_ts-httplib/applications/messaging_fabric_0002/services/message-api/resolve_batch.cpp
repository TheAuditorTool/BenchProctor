// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include <sqlite3.h>
#include "httplib.h"

void resolve_batch(const httplib::Request &, httplib::Response &res)
{
    std::string phrase;
    sqlite3 *phrase_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &phrase_db) == SQLITE_OK) {
        sqlite3_stmt *phrase_st = nullptr;
        if (sqlite3_prepare_v2(phrase_db, "SELECT name FROM users LIMIT 1", -1, &phrase_st, nullptr) == SQLITE_OK && sqlite3_step(phrase_st) == SQLITE_ROW) {
            const unsigned char *phrase_col = sqlite3_column_text(phrase_st, 0);
            if (phrase_col) phrase = reinterpret_cast<const char *>(phrase_col);
        }
        sqlite3_finalize(phrase_st);
    }
    sqlite3_close(phrase_db);
    std::string snippet = phrase.size() <= 256 && std::regex_match(phrase, std::regex("^(config|data|index|schema)$")) ? phrase : std::string("config");
    std::string _path = std::string("/var/app/data/") + snippet;
    int _src = open(_path.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
