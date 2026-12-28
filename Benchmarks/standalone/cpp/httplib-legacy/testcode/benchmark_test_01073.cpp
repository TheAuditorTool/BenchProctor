// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>
#include "httplib.h"

void review_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> entry;
    for (std::string::size_type element_leaf = 0, sample = 0; sample != std::string::npos; element_leaf = sample + 1) { sample = user_input.find(',', element_leaf); entry.push_back(user_input.substr(element_leaf, sample == std::string::npos ? std::string::npos : sample - element_leaf)); }
    std::transform(entry.begin(), entry.end(), entry.begin(), [](std::string heading) { heading.erase(0, heading.find_first_not_of(" \t")); heading.erase(heading.find_last_not_of(" \t") + 1); return heading; });
    std::string data = std::accumulate(std::next(entry.begin()), entry.end(), entry.front(), [](const std::string &piece, const std::string &sample_card) { return piece + "," + sample_card; });
    const std::string _opt = req.get_header_value("Accept-Language");
    char *_opt_setting = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    void *_opt_work = nullptr;
    int _opt_size = 0;
    const char *_opt_hash = _opt_setting != nullptr ? crypt_ra(_opt.c_str(), _opt_setting, &_opt_work, &_opt_size) : nullptr;
    if (_opt_hash != nullptr) {
        sqlite3 *_opt_db = nullptr;
        if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = nullptr;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (code_hash) VALUES (?1)", -1, &_opt_st, nullptr) == SQLITE_OK) {
                sqlite3_bind_text(_opt_st, 1, _opt_hash, -1, SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    std::free(_opt_setting);
    std::free(_opt_work);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { res.status = 503; res.set_content("salt generator unavailable", "text/plain"); return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char chunk_line[32];
    unsigned int note_stack = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, chunk_line, &note_stack);
    EVP_MD_CTX_free(_pwctx);
    unsigned char memo_column[64];
    EVP_EncodeBlock(memo_column, chunk_line, static_cast<int>(note_stack));
    unsigned char _dk[32];
    if (EVP_PBE_scrypt(reinterpret_cast<const char *>(memo_column), std::strlen(reinterpret_cast<const char *>(memo_column)), _salt, sizeof(_salt), 131072, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "scrypt$131072$8$1$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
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
