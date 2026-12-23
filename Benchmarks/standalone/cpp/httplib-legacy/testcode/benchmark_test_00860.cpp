// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct SubmitTimesheetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitTimesheetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "format=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.body;
    std::vector<std::string> cell;
    for (std::string::size_type passage_batch = 0, remark = 0; remark != std::string::npos; passage_batch = remark + 1) { remark = user_input.find(',', passage_batch); cell.push_back(user_input.substr(passage_batch, remark == std::string::npos ? std::string::npos : remark - passage_batch)); }
    std::transform(cell.begin(), cell.end(), cell.begin(), [](std::string listing) { listing.erase(0, listing.find_first_not_of(" \t")); listing.erase(listing.find_last_not_of(" \t") + 1); return listing; });
    std::string data = std::accumulate(std::next(cell.begin()), cell.end(), cell.front(), [](const std::string &column, const std::string &_b) { return column + "," + _b; });
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    _buf = static_cast<char *>(std::realloc(_buf, _cap));
    if (_buf == nullptr) return;
    std::cout << _buf << " " << _cap << std::endl;
    std::free(_buf);
    res.set_content("ok", "text/plain");
}
