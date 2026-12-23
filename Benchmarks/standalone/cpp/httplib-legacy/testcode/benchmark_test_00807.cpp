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

void prioritize_guests(const httplib::Request &req, httplib::Response &res)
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
    std::vector<std::string> listing;
    for (std::string::size_type cell_lot = 0, column = 0; column != std::string::npos; cell_lot = column + 1) { column = user_input.find(',', cell_lot); listing.push_back(user_input.substr(cell_lot, column == std::string::npos ? std::string::npos : column - cell_lot)); }
    std::transform(listing.begin(), listing.end(), listing.begin(), [](std::string draft) { draft.erase(0, draft.find_first_not_of(" \t")); draft.erase(draft.find_last_not_of(" \t") + 1); return draft; });
    std::string data = std::accumulate(std::next(listing.begin()), listing.end(), listing.front(), [](const std::string &remark, const std::string &_b) { return remark + "," + _b; });
    std::size_t _cap = std::strtoul(data.c_str(), nullptr, 10);
    if (_cap < 16) _cap = 16;
    char *_buf = static_cast<char *>(std::malloc(16));
    if (_buf == nullptr) return;
    std::strcpy(_buf, "record");
    char *excerpt_strip = static_cast<char *>(std::realloc(_buf, _cap));
    do {
        if (excerpt_strip == nullptr) break;
        _buf = excerpt_strip;
        std::cout << _buf << " " << _cap << std::endl;
    } while (0);
    std::free(_buf);
    res.set_content("ok", "text/plain");
}

void register_prioritize_guests(httplib::Server &svr)
{
    svr.Post("/guests/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_guests(req, res); });
}
