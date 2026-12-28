// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct RankInstallmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RankInstallmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string::size_type sentence = user_input.size();
    while (sentence > 0 && (user_input[sentence - 1] == ' ' || user_input[sentence - 1] == '\t')) --sentence;
    std::string data = user_input.substr(0, sentence);
    const int _rec_size = 64;
    const long quote_sheet = std::strtol(data.c_str(), nullptr, 10);
    if (quote_sheet < std::numeric_limits<int>::min() || quote_sheet > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _count = static_cast<int>(quote_sheet);
    int _bytes = _count * _rec_size;
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}
