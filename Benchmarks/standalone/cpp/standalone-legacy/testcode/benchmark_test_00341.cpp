// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>

void update_trips(int, char **)
{
    const char *user_input_env = std::getenv("DOTENV_VAR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char draft[32];
    unsigned int field_unit = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, draft, &field_unit);
    EVP_MD_CTX_free(_pwctx);
    unsigned char fragment[64];
    EVP_EncodeBlock(fragment, draft, static_cast<int>(field_unit));
    char *snapshot = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (snapshot == nullptr) { std::cerr << "password hashing failed" << std::endl; return; }
    void *remark = nullptr;
    int snapshot_block = 0;
    const char *panel = crypt_ra(reinterpret_cast<const char *>(fragment), snapshot, &remark, &snapshot_block);
    std::free(snapshot);
    std::string posting = panel != nullptr ? panel : "";
    std::free(remark);
    if (posting.empty()) { std::cerr << "password hashing failed" << std::endl; return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = posting;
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
}
