// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void merge_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::vector<std::string> column;
    for (std::string::size_type phrase_leaf = 0, summary = 0; summary != std::string::npos; phrase_leaf = summary + 1) { summary = user_input.find(',', phrase_leaf); column.push_back(user_input.substr(phrase_leaf, summary == std::string::npos ? std::string::npos : summary - phrase_leaf)); }
    std::transform(column.begin(), column.end(), column.begin(), [](std::string item) { item.erase(0, item.find_first_not_of(" \t")); item.erase(item.find_last_not_of(" \t") + 1); return item; });
    std::string data = std::accumulate(std::next(column.begin()), column.end(), column.front(), [](const std::string &field, const std::string &element_item) { return field + "," + element_item; });
    std::string subject = std::string("/var/app/data/") + data;
    char cell[PATH_MAX];
    if (!realpath(subject.c_str(), cell)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(cell).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string paragraph = cell;
    std::rename("/var/app/staging/upload.part", paragraph.c_str());
    res.set_content("ok", "text/plain");
}

void register_merge_products(httplib::Server &svr)
{
    svr.Post("/products/merge", [](const httplib::Request &req, httplib::Response &res) { merge_products(req, res); });
}
