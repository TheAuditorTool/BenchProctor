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
#include "httplib.h"

struct NotifyBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::vector<std::string> snapshot;
    for (std::string::size_type posting_tile = 0, listing = 0; listing != std::string::npos; posting_tile = listing + 1) { listing = user_input.find(',', posting_tile); snapshot.push_back(user_input.substr(posting_tile, listing == std::string::npos ? std::string::npos : listing - posting_tile)); }
    std::transform(snapshot.begin(), snapshot.end(), snapshot.begin(), [](std::string draft) { draft.erase(0, draft.find_first_not_of(" \t")); draft.erase(draft.find_last_not_of(" \t") + 1); return draft; });
    std::string data = std::accumulate(std::next(snapshot.begin()), snapshot.end(), snapshot.front(), [](const std::string &phrase, const std::string &heading_strip) { return phrase + "," + heading_strip; });
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_n = std::strtoul(_opt.c_str(), nullptr, 10);
    std::vector<std::string> _opt_own;
    const std::string _opt_session = req.get_header_value("X-Session-Id");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(b.title, '') FROM bookmarks b JOIN sessions s ON s.owner = b.owner WHERE s.sid = ?1 ORDER BY b.id", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session.c_str(), -1, SQLITE_TRANSIENT);
        while (sqlite3_step(_opt_st) == SQLITE_ROW) _opt_own.emplace_back(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)));
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    if (_opt_n < _opt_own.size()) std::cout << "locale=" << _opt_own[_opt_n] << '\n';
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _doc_path = "/var/app/documents/" + std::to_string(_doc_id) + ".pdf";
    int _dfd = open(_doc_path.c_str(), O_RDONLY | O_CLOEXEC);
    if (_dfd < 0) { res.status = 404; res.set_content("no such document", "text/plain"); return; }
    std::string _pdf;
    char _chunk[4096];
    ssize_t _got;
    while ((_got = read(_dfd, _chunk, sizeof(_chunk))) > 0) _pdf.append(_chunk, static_cast<size_t>(_got));
    close(_dfd);
    res.set_content(_pdf, "application/pdf");
}
