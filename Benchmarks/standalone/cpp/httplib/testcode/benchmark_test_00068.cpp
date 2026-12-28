// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void restore_visits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format=" << _opt_text << '\n';
    std::string user_input = req.matches[1].str();
    std::vector<std::string> heading;
    for (std::string::size_type memo_entry = 0, notice = 0; notice != std::string::npos; memo_entry = notice + 1) { notice = user_input.find(',', memo_entry); heading.push_back(user_input.substr(memo_entry, notice == std::string::npos ? std::string::npos : notice - memo_entry)); }
    std::transform(heading.begin(), heading.end(), heading.begin(), [](std::string piece) { piece.erase(0, piece.find_first_not_of(" \t")); piece.erase(piece.find_last_not_of(" \t") + 1); return piece; });
    std::string data = std::accumulate(std::next(heading.begin()), heading.end(), heading.front(), [](const std::string &posting, const std::string &excerpt_part) { return posting + "," + excerpt_part; });
    size_t sheet_group = data.size();
    char *_dst = new char[sheet_group + 1];
    std::memcpy(_dst, data.c_str(), sheet_group + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_restore_visits(httplib::Server &svr)
{
    svr.Post("/visits/restore/(.+)", [](const httplib::Request &req, httplib::Response &res) { restore_visits(req, res); });
}
