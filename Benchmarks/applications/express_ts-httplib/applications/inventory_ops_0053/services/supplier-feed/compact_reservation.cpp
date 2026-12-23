// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <numeric>
#include <iterator>
#include "httplib.h"

void compact_reservation(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("Origin");
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = preface.find(',', _from); _items.push_back(preface.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string backorder = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::string restock = backorder.size() <= 256 && std::regex_match(backorder, std::regex("^(config|data|index|schema)$")) ? backorder : std::string("config");
    std::string _path = std::string("/var/app/data/") + restock;
    std::error_code _ec;
    std::filesystem::copy_file(_path, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
    res.set_content("ok", "text/plain");
}
