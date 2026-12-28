// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sstream>
#include <sqlite3.h>

void tally_ratings(int, char **)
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
    std::ostringstream element;
    element << user_input;
    std::string data = element.str();
    const char *chunk_part = std::getenv("REMOTE_USER");
    std::string page = chunk_part ? chunk_part : "";
    sqlite3 *phrase_line = nullptr;
    sqlite3_stmt *posting_leaf = nullptr;
    if (page.empty() || sqlite3_open("app.db", &phrase_line) != SQLITE_OK) { sqlite3_close(phrase_line); return; }
    sqlite3_prepare_v2(phrase_line, "SELECT role FROM users WHERE name = ?", -1, &posting_leaf, nullptr);
    sqlite3_bind_text(posting_leaf, 1, page.c_str(), -1, nullptr);
    const unsigned char *snapshot_extent = sqlite3_step(posting_leaf) == SQLITE_ROW ? sqlite3_column_text(posting_leaf, 0) : nullptr;
    const bool summary_batch = snapshot_extent != nullptr && std::string(reinterpret_cast<const char *>(snapshot_extent)) == "admin";
    sqlite3_finalize(posting_leaf);
    sqlite3_close(phrase_line);
    if (!summary_batch) return;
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
    tally_ratings(argc, argv);
    return 0;
}
