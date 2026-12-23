// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

struct AlbumGroup { virtual std::string convert_block() const = 0; virtual ~AlbumGroup() = default; };
struct FolioPiece : AlbumGroup { std::string caption; explicit FolioPiece(const std::string &title_strip) : caption(title_strip) {} std::string convert_block() const override { return caption; } };

void approve_departments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    FolioPiece remark(user_input);
    const AlbumGroup &piece = remark;
    std::string data = piece.convert_block();
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
