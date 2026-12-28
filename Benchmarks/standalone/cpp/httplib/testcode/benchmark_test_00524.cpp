// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <pwd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void show_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::vector<std::string> remark;
    for (std::string::size_type piece_lot = 0, column = 0; column != std::string::npos; piece_lot = column + 1) { column = user_input.find(',', piece_lot); remark.push_back(user_input.substr(piece_lot, column == std::string::npos ? std::string::npos : column - piece_lot)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string block) { block.erase(0, block.find_first_not_of(" \t")); block.erase(block.find_last_not_of(" \t") + 1); return block; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &item, const std::string &subject_group) { return item + "," + subject_group; });
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}

void register_show_stores(httplib::Server &svr)
{
    svr.Post("/stores/show", [](const httplib::Request &req, httplib::Response &res) { show_stores(req, res); });
}
