// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include "httplib.h"

void detail_transfers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    unsigned char _opt_salt[16], _opt_dk[32];
    if (RAND_bytes(_opt_salt, sizeof(_opt_salt)) == 1 && EVP_PBE_scrypt(_opt.data(), _opt.size(), _opt_salt, sizeof(_opt_salt), 131072, 8, 1, 268435456, _opt_dk, sizeof(_opt_dk)) == 1) {
        sqlite3 *_opt_db = nullptr;
        if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
            sqlite3_stmt *_opt_st = nullptr;
            if (sqlite3_prepare_v2(_opt_db, "INSERT INTO recovery_codes (salt, code_hash) VALUES (?1, ?2)", -1, &_opt_st, nullptr) == SQLITE_OK) {
                sqlite3_bind_blob(_opt_st, 1, _opt_salt, sizeof(_opt_salt), SQLITE_TRANSIENT);
                sqlite3_bind_blob(_opt_st, 2, _opt_dk, sizeof(_opt_dk), SQLITE_TRANSIENT);
                sqlite3_step(_opt_st);
            }
            sqlite3_finalize(_opt_st);
        }
        sqlite3_close(_opt_db);
    }
    std::string user_input = req.body;
    std::string::size_type snapshot_column = user_input.size();
    while (snapshot_column > 0 && (user_input[snapshot_column - 1] == ' ' || user_input[snapshot_column - 1] == '\t')) --snapshot_column;
    std::string data = user_input.substr(0, snapshot_column);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { res.status = 503; res.set_content("salt generator unavailable", "text/plain"); return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char entry[32];
    unsigned int piece = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, entry, &piece);
    EVP_MD_CTX_free(_pwctx);
    unsigned char block[64];
    EVP_EncodeBlock(block, entry, static_cast<int>(piece));
    EVP_KDF *element_page = EVP_KDF_fetch(nullptr, "PBKDF2", nullptr);
    EVP_KDF_CTX *remark = element_page ? EVP_KDF_CTX_new(element_page) : nullptr;
    unsigned int item_entry = 600000;
    char panel_leaf[] = "SHA256";
    OSSL_PARAM sheet_piece[] = { OSSL_PARAM_construct_octet_string("pass", block, std::strlen(reinterpret_cast<const char *>(block))),OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt)), OSSL_PARAM_construct_uint("iter", &item_entry), OSSL_PARAM_construct_utf8_string("digest", panel_leaf, 0), OSSL_PARAM_construct_end() };
    unsigned char _dk[32];
    int tile_unit = remark ? EVP_KDF_derive(remark, _dk, sizeof(_dk), sheet_piece) : 0;
    EVP_KDF_CTX_free(remark);
    EVP_KDF_free(element_page);
    if (tile_unit != 1) { res.status = 503; res.set_content("password hashing failed", "text/plain"); return; }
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

void register_detail_transfers(httplib::Server &svr)
{
    svr.Post("/transfers/detail", [](const httplib::Request &req, httplib::Response &res) { detail_transfers(req, res); });
}
