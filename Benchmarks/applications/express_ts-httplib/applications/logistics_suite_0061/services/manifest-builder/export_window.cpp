// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <fcntl.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void export_window(const httplib::Request &, httplib::Response &res)
{
    std::string subject;
    sqlite3 *subject_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &subject_db) == SQLITE_OK) {
        sqlite3_stmt *subject_st = nullptr;
        if (sqlite3_prepare_v2(subject_db, "SELECT name FROM users LIMIT 1", -1, &subject_st, nullptr) == SQLITE_OK && sqlite3_step(subject_st) == SQLITE_ROW) {
            const unsigned char *subject_col = sqlite3_column_text(subject_st, 0);
            if (subject_col) subject = reinterpret_cast<const char *>(subject_col);
        }
        sqlite3_finalize(subject_st);
    }
    sqlite3_close(subject_db);
    std::string::size_type _trim_end = subject.size();
    while (_trim_end > 0 && (subject[_trim_end - 1] == ' ' || subject[_trim_end - 1] == '\t')) --_trim_end;
    std::string parcel = subject.substr(0, _trim_end);
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string consignment = parcel.size() <= 256 && std::regex_match(parcel, _re) ? parcel : std::string("default");
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, consignment.c_str(), O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
