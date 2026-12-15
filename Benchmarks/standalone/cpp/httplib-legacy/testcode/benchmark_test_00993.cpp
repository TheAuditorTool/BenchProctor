// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void extend_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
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
    unsigned char _pep64[64];
    EVP_EncodeBlock(_pep64, _peppered, static_cast<int>(_peppered_len));
    char *_setting = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (_setting == nullptr) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    void *_cdata = nullptr;
    int _csize = 0;
    const char *_hashed = crypt_ra(reinterpret_cast<const char *>(_pep64), _setting, &_cdata, &_csize);
    std::free(_setting);
    std::string _bcrypted = _hashed != nullptr ? _hashed : "";
    std::free(_cdata);
    if (_bcrypted.empty()) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = _bcrypted;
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

void register_extend_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/extend", [](const httplib::Request &req, httplib::Response &res) { extend_payouts(req, res); });
}
