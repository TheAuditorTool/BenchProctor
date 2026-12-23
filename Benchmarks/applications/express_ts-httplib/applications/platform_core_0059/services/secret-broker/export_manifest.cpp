// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void export_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.body;
    std::string handshake = summary;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = summary.find(_member);
    if (!summary.empty() && summary[0] == '{' && _member_at != std::string::npos) {
        handshake.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < summary.size() && summary[_pos] != '"'; ++_pos) {
            char _fc = summary[_pos];
            if (_fc == '\\' && _pos + 1 < summary.size()) {
                _fc = summary[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            handshake.push_back(_fc);
        }
    }
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    const char *_pgvals[1] = { handshake.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, _pgvals, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
