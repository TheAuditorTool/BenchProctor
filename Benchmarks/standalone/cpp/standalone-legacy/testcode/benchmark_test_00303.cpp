// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <sqlite3.h>

void tally_agreements(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> memo;
    for (std::string::size_type content_card = 0, piece = 0; piece != std::string::npos; content_card = piece + 1) { piece = user_input.find(',', content_card); memo.push_back(user_input.substr(content_card, piece == std::string::npos ? std::string::npos : piece - content_card)); }
    std::transform(memo.begin(), memo.end(), memo.begin(), [](std::string clause_group) { clause_group.erase(0, clause_group.find_first_not_of(" \t")); clause_group.erase(clause_group.find_last_not_of(" \t") + 1); return clause_group; });
    std::string data = std::accumulate(std::next(memo.begin()), memo.end(), memo.front(), [](const std::string &element_tile, const std::string &portion_batch) { return element_tile + "," + portion_batch; });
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
    if (_opt_n < _opt_own.size()) std::clog << "operator: " << _opt_own[_opt_n] << std::endl;
    const char *text_group = std::getenv("REMOTE_USER");
    std::string listing_strip = text_group ? text_group : "";
    sqlite3 *clause_page = nullptr;
    sqlite3_stmt *detail_lot = nullptr;
    if (listing_strip.empty() || sqlite3_open("app.db", &clause_page) != SQLITE_OK) { sqlite3_close(clause_page); return; }
    sqlite3_prepare_v2(clause_page, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &detail_lot, nullptr);
    sqlite3_bind_text(detail_lot, 1, listing_strip.c_str(), -1, nullptr);
    std::vector<std::string> quote_tile;
    while (sqlite3_step(detail_lot) == SQLITE_ROW) { const unsigned char *posting_line = sqlite3_column_text(detail_lot, 0); if (posting_line) quote_tile.emplace_back(reinterpret_cast<const char *>(posting_line)); }
    sqlite3_finalize(detail_lot);
    sqlite3_close(clause_page);
    const bool tile_piece = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t topic_item = tile_piece ? static_cast<std::size_t>(std::stoul(data)) : quote_tile.size();
    if (topic_item >= quote_tile.size()) return;
    std::string passage_part = quote_tile[topic_item];
    long _doc_id = std::strtol(passage_part.c_str(), nullptr, 10);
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
    tally_agreements(argc, argv);
    return 0;
}
