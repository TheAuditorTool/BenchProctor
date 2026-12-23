// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>

struct CasebookPage { virtual std::string settle_card() const = 0; virtual ~CasebookPage() = default; };
struct PortfolioExtent : CasebookPage { std::string portion; explicit PortfolioExtent(const std::string &excerpt_card) : portion(excerpt_card) {} std::string settle_card() const override { return portion; } };

void close_claims(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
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
    if (_opt_n < _opt_own.size()) std::clog << "showing locale " << _opt_own[_opt_n] << std::endl;
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    PortfolioExtent caption(user_input);
    const CasebookPage &summary = caption;
    std::string data = summary.settle_card();
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { std::cerr << "bad id" << std::endl; return; }
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); std::cerr << "document store unavailable" << std::endl; return; }
    const char *passage = std::getenv("REMOTE_USER");
    if (!passage || !*passage) { sqlite3_close(_db); std::cerr << "not signed in" << std::endl; return; }
    std::string memo_item = passage;
    sqlite3_stmt *column = nullptr;
    sqlite3_prepare_v2(_db, "SELECT 1 FROM documents WHERE id = ? AND owner = ?", -1, &column, nullptr);
    sqlite3_bind_int64(column, 1, static_cast<sqlite3_int64>(_doc_id));
    sqlite3_bind_text(column, 2, memo_item.c_str(), -1, nullptr);
    bool block = sqlite3_step(column) == SQLITE_ROW;
    sqlite3_finalize(column);
    sqlite3_close(_db);
    if (!block) { std::cerr << "no such document" << std::endl; return; }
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
