// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include "httplib.h"

struct BatchAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchAppointmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = user_input.find(_member);
    if (!user_input.empty() && user_input[0] == '{' && _member_at != std::string::npos) {
        data.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < user_input.size() && user_input[_pos] != '"'; ++_pos) {
            char _fc = user_input[_pos];
            if (_fc == '\\' && _pos + 1 < user_input.size()) {
                _fc = user_input[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            data.push_back(_fc);
        }
    }
    std::string _pepper;
    if (std::FILE *_pf = std::fopen("/run/secrets/password_pepper", "r")) {
        char _pchunk[128];
        _pepper.assign(_pchunk, std::fread(_pchunk, 1, sizeof(_pchunk), _pf));
        std::fclose(_pf);
    }
    if (_pepper.empty()) { res.status = 503; res.set_content("password pepper unavailable", "text/plain"); return; }
    unsigned char _peppered[32];
    unsigned int _peppered_len = 0;
    HMAC(EVP_sha256(), _pepper.data(), static_cast<int>(_pepper.size()), reinterpret_cast<const unsigned char *>(data.data()), data.size(), _peppered, &_peppered_len);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "hmac_sha256$" + _hex(_peppered, _peppered_len);
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) == SQLITE_OK) {
        sqlite3_stmt *_st = nullptr;
        if (sqlite3_prepare_v2(_db, "INSERT INTO credentials (username, password_hash) VALUES (?, ?)", -1, &_st, nullptr) == SQLITE_OK) {
            sqlite3_bind_text(_st, 1, _username.c_str(), -1, nullptr);
            sqlite3_bind_text(_st, 2, _stored.c_str(), -1, nullptr);
            sqlite3_step(_st);
        }
        sqlite3_finalize(_st);
    }
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
