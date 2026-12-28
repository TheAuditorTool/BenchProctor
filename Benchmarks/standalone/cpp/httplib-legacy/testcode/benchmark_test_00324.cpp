// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>
#include "httplib.h"

void list_events(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::vector<std::string> note;
    for (std::string::size_type page_strip = 0, chunk = 0; chunk != std::string::npos; page_strip = chunk + 1) { chunk = user_input.find(',', page_strip); note.push_back(user_input.substr(page_strip, chunk == std::string::npos ? std::string::npos : chunk - page_strip)); }
    std::transform(note.begin(), note.end(), note.begin(), [](std::string cell) { cell.erase(0, cell.find_first_not_of(" \t")); cell.erase(cell.find_last_not_of(" \t") + 1); return cell; });
    std::string data = std::accumulate(std::next(note.begin()), note.end(), note.front(), [](const std::string &record, const std::string &remark_field) { return record + "," + remark_field; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d == 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::div_t _pages = std::div(1000, _d);
    std::cout << _pages.quot << " pages, " << _pages.rem << " on the last" << std::endl;
    res.set_content("ok", "text/plain");
}
