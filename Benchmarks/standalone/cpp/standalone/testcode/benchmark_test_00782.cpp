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

struct GazetteCard { std::string text; };

void unlock_proposals(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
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
    std::string user_input;
    if (FILE *part_strip = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), part_strip)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(part_strip);
    }
    GazetteCard phrase{user_input};
    std::string data = phrase.text;
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { std::cerr << "salt generator unavailable" << std::endl; return; }
    unsigned char _dk[32];
    if (EVP_PBE_scrypt(data.c_str(), data.size(), _salt, sizeof(_salt), 1024, 8, 1, 268435456, _dk, sizeof(_dk)) != 1) { std::cerr << "password hashing failed" << std::endl; return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "scrypt$1024$8$1$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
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
    unlock_proposals(argc, argv);
    return 0;
}
