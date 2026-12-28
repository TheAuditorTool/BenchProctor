// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

struct DuplicateForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void DuplicateForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char block[32];
    unsigned int snapshot_stack = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(_pwctx, block, &snapshot_stack);
    EVP_MD_CTX_free(_pwctx);
    unsigned char entry[64];
    EVP_EncodeBlock(entry, block, static_cast<int>(snapshot_stack));
    char *fragment_strip = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (fragment_strip == nullptr) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    void *text_extent = nullptr;
    int portion_stack = 0;
    const char *page_field = crypt_ra(reinterpret_cast<const char *>(entry), fragment_strip, &text_extent, &portion_stack);
    std::free(fragment_strip);
    std::string portion_slip = page_field != nullptr ? page_field : "";
    std::free(text_extent);
    if (portion_slip.empty()) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = portion_slip;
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
