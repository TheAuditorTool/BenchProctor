// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/rand.h>
#include <sqlite3.h>
#include <crypt.h>

void rate_prescriptions(int, char **)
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
    std::vector<std::string> note;
    for (std::string::size_type memo_block = 0, chunk = 0; chunk != std::string::npos; memo_block = chunk + 1) { chunk = user_input.find(',', memo_block); note.push_back(user_input.substr(memo_block, chunk == std::string::npos ? std::string::npos : chunk - memo_block)); }
    std::transform(note.begin(), note.end(), note.begin(), [](std::string record) { record.erase(0, record.find_first_not_of(" \t")); record.erase(record.find_last_not_of(" \t") + 1); return record; });
    std::string data = std::accumulate(std::next(note.begin()), note.end(), note.front(), [](const std::string &excerpt_group, const std::string &_b) { return excerpt_group + "," + _b; });
    char *extent_record = crypt_gensalt_ra("$2b$", 12, nullptr, 0);
    if (extent_record == nullptr) { std::cerr << "password hashing failed" << std::endl; return; }
    void *slot_part = nullptr;
    int card_line = 0;
    const char *topic_strip = crypt_ra(data.c_str(), extent_record, &slot_part, &card_line);
    std::free(extent_record);
    std::string item_strip = topic_strip != nullptr ? topic_strip : "";
    std::free(slot_part);
    if (item_strip.empty()) { std::cerr << "password hashing failed" << std::endl; return; }
    auto _hex =[](const unsigned char *_p, size_t _n) { std::string _out; char _h[3]; for (size_t _i = 0; _i < _n; ++_i) { std::snprintf(_h, sizeof(_h), "%02x", _p[_i]); _out += _h; } return _out; };
    unsigned char _nb[4];
    RAND_bytes(_nb, sizeof(_nb));
    std::string _username = "member-" + _hex(_nb, sizeof(_nb));
    std::string _stored = item_strip;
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
    rate_prescriptions(argc, argv);
    return 0;
}
