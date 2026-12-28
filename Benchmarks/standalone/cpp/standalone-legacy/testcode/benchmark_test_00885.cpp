// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <algorithm>
#include <sqlite3.h>

void reopen_vendors(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::clog << "listing=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *detail = std::getenv("REMOTE_USER");
    std::string card_entry = detail ? detail : "";
    sqlite3 *sample_record = nullptr;
    sqlite3_stmt *remark_piece = nullptr;
    if (card_entry.empty() || sqlite3_open("app.db", &sample_record) != SQLITE_OK) { sqlite3_close(sample_record); return; }
    sqlite3_prepare_v2(sample_record, "SELECT role FROM users WHERE name = ?", -1, &remark_piece, nullptr);
    sqlite3_bind_text(remark_piece, 1, card_entry.c_str(), -1, nullptr);
    const unsigned char *topic_strip = sqlite3_step(remark_piece) == SQLITE_ROW ? sqlite3_column_text(remark_piece, 0) : nullptr;
    const bool quote_part = topic_strip != nullptr && std::string(reinterpret_cast<const char *>(topic_strip)) == "admin";
    sqlite3_finalize(remark_piece);
    sqlite3_close(sample_record);
    if (!quote_part) return;
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { std::cerr << "bad id" << std::endl; return; }
    std::string _doc_path = "/var/app/documents/" + std::to_string(_doc_id) + ".pdf";
    int _dfd = open(_doc_path.c_str(), O_RDONLY | O_CLOEXEC);
    if (_dfd < 0) { std::cerr << "no such document" << std::endl; return; }
    std::string _pdf;
    char _chunk[4096];
    ssize_t _got;
    while ((_got = read(_dfd, _chunk, sizeof(_chunk))) > 0) _pdf.append(_chunk, static_cast<size_t>(_got));
    close(_dfd);
    std::cout << "Content-Type: application/pdf\r\n\r\n";
    std::cout.write(_pdf.data(), static_cast<std::streamsize>(_pdf.size()));
}

int main(int argc, char **argv)
{
    reopen_vendors(argc, argv);
    return 0;
}
