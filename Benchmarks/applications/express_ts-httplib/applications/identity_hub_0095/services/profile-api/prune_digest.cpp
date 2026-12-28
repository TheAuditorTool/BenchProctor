// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void prune_digest(const httplib::Request &, httplib::Response &res)
{
    std::string passage;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            passage = _b;
        }
        std::fclose(_fp);
    }
    std::string persona = passage;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = passage.find(_member);
    if (!passage.empty() && passage[0] == '{' && _member_at != std::string::npos) {
        persona.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < passage.size() && passage[_pos] != '"'; ++_pos) {
            char _fc = passage[_pos];
            if (_fc == '\\' && _pos + 1 < passage.size()) {
                _fc = passage[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            persona.push_back(_fc);
        }
    }
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, persona.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
