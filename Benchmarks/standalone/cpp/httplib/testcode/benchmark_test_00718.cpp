// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct ResumeBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string::size_type cell = user_input.size();
    while (cell > 0 && (user_input[cell - 1] == ' ' || user_input[cell - 1] == '\t')) --cell;
    std::string data = user_input.substr(0, cell);
    const size_t _rec_size = 64;
    long _count = std::strtol(data.c_str(), nullptr, 10);
    if (_count <= 0 || _count > 65536) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t _bytes = (size_t)_count * _rec_size;
    char *_recs = new (std::nothrow) char[_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}
