// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sqlite3.h>

void archive_surveys(int, char **)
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
    std::string::size_type outline = user_input.size();
    while (outline > 0 && (user_input[outline - 1] == ' ' || user_input[outline - 1] == '\t')) --outline;
    std::string data = user_input.substr(0, outline);
    const char *section_slip = std::getenv("REMOTE_USER");
    std::string posting = section_slip ? section_slip : "";
    sqlite3 *card = nullptr;
    sqlite3_stmt *field = nullptr;
    if (posting.empty() || sqlite3_open("app.db", &card) != SQLITE_OK) { sqlite3_close(card); return; }
    sqlite3_prepare_v2(card, "SELECT role FROM users WHERE name = ?", -1, &field, nullptr);
    sqlite3_bind_text(field, 1, posting.c_str(), -1, nullptr);
    const unsigned char *extent_piece = sqlite3_step(field) == SQLITE_ROW ? sqlite3_column_text(field, 0) : nullptr;
    const bool part = extent_piece != nullptr && std::string(reinterpret_cast<const char *>(extent_piece)) == "admin";
    sqlite3_finalize(field);
    sqlite3_close(card);
    if (!part) return;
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
