// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <functional>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include "httplib.h"

struct ScheduleWarrantiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleWarrantiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    auto item = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = item(user_input);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { res.status = 503; res.set_content("salt generator unavailable", "text/plain"); return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char listing_line[32];
    unsigned int clause_piece = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, listing_line, &clause_piece);
    EVP_MD_CTX_free(_pwctx);
    unsigned char caption_strip[64];
    EVP_EncodeBlock(caption_strip, listing_line, static_cast<int>(clause_piece));
    EVP_KDF *row_group = EVP_KDF_fetch(nullptr, "PBKDF2", nullptr);
    EVP_KDF_CTX *sentence_part = row_group ? EVP_KDF_CTX_new(row_group) : nullptr;
    unsigned int slot_unit = 600000;
    char outline_panel[] = "SHA256";
    OSSL_PARAM sheet_group[] = { OSSL_PARAM_construct_octet_string("pass", caption_strip, std::strlen(reinterpret_cast<const char *>(caption_strip))),OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt)), OSSL_PARAM_construct_uint("iter", &slot_unit), OSSL_PARAM_construct_utf8_string("digest", outline_panel, 0), OSSL_PARAM_construct_end() };
    unsigned char _dk[32];
    int outline_block = sentence_part ? EVP_KDF_derive(sentence_part, _dk, sizeof(_dk), sheet_group) : 0;
    EVP_KDF_CTX_free(sentence_part);
    EVP_KDF_free(row_group);
    if (outline_block != 1) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "pbkdf2_sha256$600000$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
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
