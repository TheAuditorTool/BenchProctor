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

void credit_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string ledger;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"payments_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { ledger.push_back((char)_cp); }
                    else if (_cp < 0x800) { ledger.push_back((char)(0xC0 | (_cp >> 6))); ledger.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { ledger.push_back((char)(0xE0 | (_cp >> 12))); ledger.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); ledger.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            ledger.push_back(_ch);
        }
    }
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string remittance = ledger.size() <= 256 && std::regex_match(ledger, _re) ? ledger : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + remittance + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
