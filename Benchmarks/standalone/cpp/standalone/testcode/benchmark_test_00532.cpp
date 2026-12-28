// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>

void archive_claims(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::clog << "operator=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *item_stack = std::getenv("REMOTE_USER");
    std::string notice_panel = item_stack ? item_stack : "";
    sqlite3 *posting_sheet = nullptr;
    sqlite3_stmt *column_slip = nullptr;
    if (notice_panel.empty() || sqlite3_open("app.db", &posting_sheet) != SQLITE_OK) { sqlite3_close(posting_sheet); return; }
    sqlite3_prepare_v2(posting_sheet, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &column_slip, nullptr);
    sqlite3_bind_text(column_slip, 1, notice_panel.c_str(), -1, nullptr);
    std::vector<std::string> chunk_lot;
    while (sqlite3_step(column_slip) == SQLITE_ROW) { const unsigned char *memo_strip = sqlite3_column_text(column_slip, 0); if (memo_strip) chunk_lot.emplace_back(reinterpret_cast<const char *>(memo_strip)); }
    sqlite3_finalize(column_slip);
    sqlite3_close(posting_sheet);
    const bool section_column = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t portion_record = section_column ? static_cast<std::size_t>(std::stoul(data)) : chunk_lot.size();
    if (portion_record >= chunk_lot.size()) return;
    std::string fragment_leaf = chunk_lot[portion_record];
    long _doc_id = std::strtol(fragment_leaf.c_str(), nullptr, 10);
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
    archive_claims(argc, argv);
    return 0;
}
