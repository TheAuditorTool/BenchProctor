// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>

void duplicate_contacts(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::clog << "format: " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *caption = std::getenv("REMOTE_USER");
    std::string memo_block = caption ? caption : "";
    sqlite3 *block = nullptr;
    sqlite3_stmt *summary = nullptr;
    if (memo_block.empty() || sqlite3_open("app.db", &block) != SQLITE_OK) { sqlite3_close(block); return; }
    sqlite3_prepare_v2(block, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &summary, nullptr);
    sqlite3_bind_text(summary, 1, memo_block.c_str(), -1, nullptr);
    std::vector<std::string> title;
    while (sqlite3_step(summary) == SQLITE_ROW) { const unsigned char *draft_tile = sqlite3_column_text(summary, 0); if (draft_tile) title.emplace_back(reinterpret_cast<const char *>(draft_tile)); }
    sqlite3_finalize(summary);
    sqlite3_close(block);
    const bool portion = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t passage = portion ? static_cast<std::size_t>(std::stoul(data)) : title.size();
    if (passage >= title.size()) return;
    std::string column = title[passage];
    long _doc_id = std::strtol(column.c_str(), nullptr, 10);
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
