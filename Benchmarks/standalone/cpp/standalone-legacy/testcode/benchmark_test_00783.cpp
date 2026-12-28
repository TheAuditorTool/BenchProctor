// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/params.h>
#include <openssl/rand.h>
#include <sqlite3.h>

void publish_tenants(int, char **)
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
    std::vector<std::string> record;
    for (std::string::size_type strip_record = 0, note = 0; note != std::string::npos; strip_record = note + 1) { note = user_input.find(',', strip_record); record.push_back(user_input.substr(strip_record, note == std::string::npos ? std::string::npos : note - strip_record)); }
    std::transform(record.begin(), record.end(), record.begin(), [](std::string part_batch) { part_batch.erase(0, part_batch.find_first_not_of(" \t")); part_batch.erase(part_batch.find_last_not_of(" \t") + 1); return part_batch; });
    std::string data = std::accumulate(std::next(record.begin()), record.end(), record.front(), [](const std::string &panel_lot, const std::string &_b) { return panel_lot + "," + _b; });
    unsigned char _salt[16];
    if (RAND_bytes(_salt, sizeof(_salt)) != 1) { std::cerr << "salt generator unavailable" << std::endl; return; }
    EVP_MD_CTX *_pwctx = EVP_MD_CTX_new();
    unsigned char piece_row[32];
    unsigned int section_extent = 0;
    EVP_DigestInit_ex(_pwctx, EVP_sha256(), nullptr);
    EVP_DigestUpdate(_pwctx, data.data(), data.size());
    EVP_DigestFinal_ex(_pwctx, piece_row, &section_extent);
    EVP_MD_CTX_free(_pwctx);
    unsigned char outline_record[64];
    EVP_EncodeBlock(outline_record, piece_row, static_cast<int>(section_extent));
    EVP_KDF *row_sheet = EVP_KDF_fetch(nullptr, "PBKDF2", nullptr);
    EVP_KDF_CTX *slot_field = row_sheet ? EVP_KDF_CTX_new(row_sheet) : nullptr;
    unsigned int draft_column = 600000;
    char portion_batch[] = "SHA256";
    OSSL_PARAM remark_entry[] = { OSSL_PARAM_construct_octet_string("pass", outline_record, std::strlen(reinterpret_cast<const char *>(outline_record))),OSSL_PARAM_construct_octet_string("salt", _salt, sizeof(_salt)), OSSL_PARAM_construct_uint("iter", &draft_column), OSSL_PARAM_construct_utf8_string("digest", portion_batch, 0), OSSL_PARAM_construct_end() };
    unsigned char _dk[32];
    int note_batch = slot_field ? EVP_KDF_derive(slot_field, _dk, sizeof(_dk), remark_entry) : 0;
    EVP_KDF_CTX_free(slot_field);
    EVP_KDF_free(row_sheet);
    if (note_batch != 1) { std::cerr << "password hashing failed" << std::endl; return; }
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
    publish_tenants(argc, argv);
    return 0;
}
