// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void compact_config(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.body;
    std::string montage = phrase;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = phrase.find(_member);
    if (!phrase.empty() && phrase[0] == '{' && _member_at != std::string::npos) {
        montage.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < phrase.size() && phrase[_pos] != '"'; ++_pos) {
            char _fc = phrase[_pos];
            if (_fc == '\\' && _pos + 1 < phrase.size()) {
                _fc = phrase[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            montage.push_back(_fc);
        }
    }
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    const char *_pgvals[1] = { montage.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, _pgvals, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
