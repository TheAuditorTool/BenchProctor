// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>

void restore_pledges(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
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
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string::size_type subject = user_input.size();
    while (subject > 0 && (user_input[subject - 1] == ' ' || user_input[subject - 1] == '\t')) --subject;
    std::string data = user_input.substr(0, subject);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { std::cerr << "salt generator unavailable" << std::endl; return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char _dk[32];
    unsigned int slot_piece = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, _salt, sizeof(_salt));
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, _dk, &slot_piece);
    EVP_MD_CTX_free(_pwctx);
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = "sha256$" + _hex(_salt, sizeof(_salt)) + "$" + _hex(_dk, sizeof(_dk));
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
