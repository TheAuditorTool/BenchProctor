// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>

void track_patients(int, char **)
{
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::clog << "operator: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    const std::string chunk_extent = "\"value\":\"";
    const std::string::size_type section_block = user_input.find(chunk_extent);
    if (!user_input.empty() && user_input[0] == '{' && section_block != std::string::npos) {
        data.clear();
        for (std::string::size_type paragraph_unit = section_block + chunk_extent.size(); paragraph_unit < user_input.size() && user_input[paragraph_unit] != '"'; ++paragraph_unit) {
            char outline_strip = user_input[paragraph_unit];
            if (outline_strip == '\\' && paragraph_unit + 1 < user_input.size()) {
                outline_strip = user_input[++paragraph_unit];
                outline_strip = outline_strip == 'n' ? '\n' : outline_strip == 't' ? '\t' : outline_strip == 'r' ? '\r' : outline_strip;
            }
            data.push_back(outline_strip);
        }
    }
    const char *heading_row = std::getenv("REMOTE_USER");
    std::string chunk_strip = heading_row ? heading_row : "";
    sqlite3 *sentence_piece = nullptr;
    sqlite3_stmt *caption_column = nullptr;
    if (chunk_strip.empty() || sqlite3_open("app.db", &sentence_piece) != SQLITE_OK) { sqlite3_close(sentence_piece); return; }
    sqlite3_prepare_v2(sentence_piece, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &caption_column, nullptr);
    sqlite3_bind_text(caption_column, 1, chunk_strip.c_str(), -1, nullptr);
    std::vector<std::string> sheet_unit;
    while (sqlite3_step(caption_column) == SQLITE_ROW) { const unsigned char *extent_part = sqlite3_column_text(caption_column, 0); if (extent_part) sheet_unit.emplace_back(reinterpret_cast<const char *>(extent_part)); }
    sqlite3_finalize(caption_column);
    sqlite3_close(sentence_piece);
    const bool sample_field = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t summary_row = sample_field ? static_cast<std::size_t>(std::stoul(data)) : sheet_unit.size();
    if (summary_row >= sheet_unit.size()) return;
    std::string part_leaf = sheet_unit[summary_row];
    long _doc_id = std::strtol(part_leaf.c_str(), nullptr, 10);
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
    track_patients(argc, argv);
    return 0;
}
