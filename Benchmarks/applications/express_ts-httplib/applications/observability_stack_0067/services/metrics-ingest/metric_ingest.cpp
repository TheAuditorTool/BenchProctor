// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void ingest_metric(const httplib::Request &req, httplib::Response &res)
{
    std::string memo;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"telemetry_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { memo.push_back((char)_cp); }
                    else if (_cp < 0x800) { memo.push_back((char)(0xC0 | (_cp >> 6))); memo.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { memo.push_back((char)(0xE0 | (_cp >> 12))); memo.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); memo.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            memo.push_back(_ch);
        }
    }
    std::string gauge = memo.size() <= 256 && std::regex_match(memo, std::regex("^(asc|desc|name|created)$")) ? memo : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + gauge + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
