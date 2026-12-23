// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <fcntl.h>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void prune_bundle(const httplib::Request &, httplib::Response &res)
{
    std::string passage;
    sqlite3 *passage_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &passage_db) == SQLITE_OK) {
        sqlite3_stmt *passage_st = nullptr;
        if (sqlite3_prepare_v2(passage_db, "SELECT text FROM comments LIMIT 1", -1, &passage_st, nullptr) == SQLITE_OK && sqlite3_step(passage_st) == SQLITE_ROW) {
            const unsigned char *passage_col = sqlite3_column_text(passage_st, 0);
            if (passage_col) passage = reinterpret_cast<const char *>(passage_col);
        }
        sqlite3_finalize(passage_st);
    }
    sqlite3_close(passage_db);
    std::string remittance = !passage.empty() ? passage : std::string();
    std::string disbursement = std::string("/var/app/data/") + std::filesystem::path(remittance).filename().string();
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, disbursement.c_str() + 14, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
