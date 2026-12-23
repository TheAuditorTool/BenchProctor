// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void reconcile_config(const httplib::Request &, httplib::Response &res)
{
    std::string transcript;
    sqlite3 *transcript_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &transcript_db) == SQLITE_OK) {
        sqlite3_stmt *transcript_st = nullptr;
        if (sqlite3_prepare_v2(transcript_db, "SELECT name FROM users LIMIT 1", -1, &transcript_st, nullptr) == SQLITE_OK && sqlite3_step(transcript_st) == SQLITE_ROW) {
            const unsigned char *transcript_col = sqlite3_column_text(transcript_st, 0);
            if (transcript_col) transcript = reinterpret_cast<const char *>(transcript_col);
        }
        sqlite3_finalize(transcript_st);
    }
    sqlite3_close(transcript_db);
    std::string handshake;
    if (!transcript.empty()) handshake = transcript;
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + handshake + "\">" + handshake + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
