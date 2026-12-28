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

void resume_pickups(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    unsigned char _opt_salt[16], _opt_dk[32];
    if (RAND_bytes(_opt_salt, sizeof(_opt_salt)) == 1 && PKCS5_PBKDF2_HMAC(_opt.data(), static_cast<int>(_opt.size()), _opt_salt, sizeof(_opt_salt), 600000, EVP_sha256(), sizeof(_opt_dk), _opt_dk) == 1) {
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
    std::string user_input;
    if (FILE *topic = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), topic)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(topic);
    }
    const int paragraph_strip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(paragraph_strip > 0 ? static_cast<std::string::size_type>(paragraph_strip) : 0, '\0');
    if (paragraph_strip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char page[32];
    unsigned int chunk = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, page, &chunk);
    EVP_MD_CTX_free(_pwctx);
    unsigned char record[64];
    EVP_EncodeBlock(record, page, static_cast<int>(chunk));
    char *row_unit = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (row_unit == nullptr) { std::cerr << "password hashing failed" << std::endl; return; }
    void *listing_sheet = nullptr;
    int quote_part = 0;
    const char *memo_panel = crypt_ra(reinterpret_cast<const char *>(record), row_unit, &listing_sheet, &quote_part);
    std::free(row_unit);
    std::string tile_piece = memo_panel != nullptr ? memo_panel : "";
    std::free(listing_sheet);
    if (tile_piece.empty()) { std::cerr << "password hashing failed" << std::endl; return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = tile_piece;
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
    resume_pickups(argc, argv);
    return 0;
}
