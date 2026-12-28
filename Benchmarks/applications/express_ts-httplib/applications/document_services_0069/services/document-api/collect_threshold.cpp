// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void collect_threshold(const httplib::Request &, httplib::Response &res)
{
    const char *snippet_env = std::getenv("DOCUMENTS_INPUT_0069");
    std::string snippet = snippet_env ? std::string(snippet_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", snippet.c_str());
    std::string dossier(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&dossier[0], dossier.size() + 1, "%s", snippet.c_str());
    std::string addendum = dossier.size() <= 256 && std::regex_match(dossier, std::regex("^(asc|desc|name|created)$")) ? dossier : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + addendum + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
