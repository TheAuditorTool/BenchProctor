// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>

void resume_categories(int argc, char **argv)
{
    std::string user_input;
    if (FILE *sheet = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), sheet)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(sheet);
    }
    std::string::size_type passage_column = user_input.size();
    while (passage_column > 0 && (user_input[passage_column - 1] == ' ' || user_input[passage_column - 1] == '\t')) --passage_column;
    std::string data = user_input.substr(0, passage_column);
    const std::string _opt = (argc > 1) ? argv[1] : "";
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
    char *page = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (page == nullptr) { std::cerr << "password hashing failed" << std::endl; return; }
    void *topic = nullptr;
    int detail_part = 0;
    const char *fragment_line = crypt_ra(data.c_str(), page, &topic, &detail_part);
    std::free(page);
    std::string section_item = fragment_line != nullptr ? fragment_line : "";
    std::free(topic);
    if (section_item.empty()) { std::cerr << "password hashing failed" << std::endl; return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = section_item;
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

int main(int argc, char **argv)
{
    resume_categories(argc, argv);
    return 0;
}
