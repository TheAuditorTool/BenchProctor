// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <openssl/rand.h>
#include <sqlite3.h>

static std::string extend_part(const std::string &field) { std::string::size_type _b = field.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? field : field.substr(_b); }

void reconcile_assets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = extend_part(user_input);
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { std::cerr << "salt generator unavailable" << std::endl; return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char item_part[32];
    unsigned int piece_leaf = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, item_part, &piece_leaf);
    EVP_MD_CTX_free(_pwctx);
    unsigned char outline_lot[64];
    EVP_EncodeBlock(outline_lot, item_part, static_cast<int>(piece_leaf));
    EVP_KDF *clause_block = EVP_KDF_fetch(nullptr, "PBKDF2", nullptr);
    EVP_KDF_CTX *detail_piece = clause_block ? EVP_KDF_CTX_new(clause_block) : nullptr;
    unsigned int strip_row = 600000;
    char detail_entry[] = "SHA256";
    OSSL_PARAM clause_unit[] = { OSSL_PARAM_construct_octet_string("pass", outline_lot, std::strlen(reinterpret_cast<const char *>(outline_lot))),OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt)), OSSL_PARAM_construct_uint("iter", &strip_row), OSSL_PARAM_construct_utf8_string("digest", detail_entry, 0), OSSL_PARAM_construct_end() };
    unsigned char _dk[32];
    int subject_sheet = detail_piece ? EVP_KDF_derive(detail_piece, _dk, sizeof(_dk), clause_unit) : 0;
    EVP_KDF_CTX_free(detail_piece);
    EVP_KDF_free(clause_block);
    if (subject_sheet != 1) { std::cerr << "password hashing failed" << std::endl; return; }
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
}

int main(int argc, char **argv)
{
    reconcile_assets(argc, argv);
    return 0;
}
