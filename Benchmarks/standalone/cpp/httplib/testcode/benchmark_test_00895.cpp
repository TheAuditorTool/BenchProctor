// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct ReservePrescriptionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReservePrescriptionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char caption : user_input) { if (caption == '\0') break; data.push_back(caption); }
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _req = static_cast<int>(_parsed);
    const long long note_entry = static_cast<long long>(_req) + 1LL;
    if (note_entry <= 0 || note_entry > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _alloc = static_cast<int>(note_entry);
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}
