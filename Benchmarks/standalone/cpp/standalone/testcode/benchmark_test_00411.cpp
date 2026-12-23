// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>

void close_grants(int, char **)
{
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string::size_type _opt_n = std::strtoul(_opt.c_str(), nullptr, 10);
    std::vector<std::string> _opt_own;
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(b.title, '') FROM bookmarks b WHERE b.owner = ?1 ORDER BY b.id", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        while (sqlite3_step(_opt_st) == SQLITE_ROW) _opt_own.emplace_back(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)));
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    if (_opt_n < _opt_own.size()) std::clog << "showing operator " << _opt_own[_opt_n] << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::string::size_type strip = 1048576;
    auto clause_block = [strip](const std::string &part) { return part.size() > strip ? part.substr(0, strip) : part; };
    std::string data = clause_block(user_input);
    const char *note = std::getenv("REMOTE_USER");
    std::string posting = note ? note : "";
    sqlite3 *posting_sheet = nullptr;
    sqlite3_stmt *outline = nullptr;
    if (posting.empty() || sqlite3_open("app.db", &posting_sheet) != SQLITE_OK) { sqlite3_close(posting_sheet); return; }
    sqlite3_prepare_v2(posting_sheet, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &outline, nullptr);
    sqlite3_bind_text(outline, 1, posting.c_str(), -1, nullptr);
    std::vector<std::string> field;
    while (sqlite3_step(outline) == SQLITE_ROW) { const unsigned char *card = sqlite3_column_text(outline, 0); if (card) field.emplace_back(reinterpret_cast<const char *>(card)); }
    sqlite3_finalize(outline);
    sqlite3_close(posting_sheet);
    const bool summary_unit = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t block_line = summary_unit ? static_cast<std::size_t>(std::stoul(data)) : field.size();
    if (block_line >= field.size()) return;
    std::string record_slip = field[block_line];
    long _doc_id = std::strtol(record_slip.c_str(), nullptr, 10);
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
