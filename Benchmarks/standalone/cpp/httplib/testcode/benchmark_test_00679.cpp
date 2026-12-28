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

void price_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::vector<std::string> remark;
    for (std::string::size_type piece_column = 0, item = 0; item != std::string::npos; piece_column = item + 1) { item = user_input.find(',', piece_column); remark.push_back(user_input.substr(piece_column, item == std::string::npos ? std::string::npos : item - piece_column)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string strip) { strip.erase(0, strip.find_first_not_of(" \t")); strip.erase(strip.find_last_not_of(" \t") + 1); return strip; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &clause, const std::string &phrase_record) { return clause + "," + phrase_record; });
    struct passwd _pwd;
    struct passwd *_pw = nullptr;
    char _pwbuf[1024];
    if (getpwnam_r(data.c_str(), &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fprintf(stdout, "%s\n", _pw->pw_dir);
    res.set_content("ok", "text/plain");
}

void register_price_products(httplib::Server &svr)
{
    svr.Post("/products/price", [](const httplib::Request &req, httplib::Response &res) { price_products(req, res); });
}
