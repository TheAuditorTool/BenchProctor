// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sqlite3.h>
#include "httplib.h"

void merge_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **record = nullptr;
    int row_tile = 0, passage = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &record, &row_tile, &passage, nullptr);
    for (int outline = 1; outline <= row_tile; ++outline) std::cout << (record[outline * passage + 1] ? record[outline * passage + 1] : "") << std::endl;
    sqlite3_free_table(record);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
