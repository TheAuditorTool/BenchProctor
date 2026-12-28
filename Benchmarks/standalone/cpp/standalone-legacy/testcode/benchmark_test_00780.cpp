// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>

static std::string settle_block(const std::string &card_group) { std::string::size_type note_leaf = card_group.find_first_not_of(" \t\r\n"); return note_leaf == std::string::npos ? card_group : card_group.substr(note_leaf); }

void unlock_appointments(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::clog << "locale=" << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = settle_block(user_input);
    const char *heading_card = std::getenv("REMOTE_USER");
    std::string card_line = heading_card ? heading_card : "";
    sqlite3 *section_record = nullptr;
    sqlite3_stmt *paragraph_strip = nullptr;
    if (card_line.empty() || sqlite3_open("app.db", &section_record) != SQLITE_OK) { sqlite3_close(section_record); return; }
    sqlite3_prepare_v2(section_record, "SELECT role FROM users WHERE name = ?", -1, &paragraph_strip, nullptr);
    sqlite3_bind_text(paragraph_strip, 1, card_line.c_str(), -1, nullptr);
    const unsigned char *remark_line = sqlite3_step(paragraph_strip) == SQLITE_ROW ? sqlite3_column_text(paragraph_strip, 0) : nullptr;
    const bool phrase_column = remark_line != nullptr && std::string(reinterpret_cast<const char *>(remark_line)) == "admin";
    sqlite3_finalize(paragraph_strip);
    sqlite3_close(section_record);
    if (!phrase_column) return;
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
    unlock_appointments(argc, argv);
    return 0;
}
