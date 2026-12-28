// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

struct ReassignLessonsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignLessonsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::map<std::string, std::string> notice_sheet = {{"value", user_input}};
    const std::map<std::string, std::string> entry_lot = {{"value", ""}, {"mode", "plain"}};
    notice_sheet.insert(entry_lot.begin(), entry_lot.end());
    std::string data = notice_sheet["value"];
    const int _rec_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _count = static_cast<int>(_parsed);
    int _bytes;
    if (__builtin_mul_overflow(_count, _rec_size, &_bytes) || _bytes <= 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}
