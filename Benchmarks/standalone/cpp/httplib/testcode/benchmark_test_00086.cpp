// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

void pin_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream tile;
    tile << user_input;
    std::string data = tile.str();
    struct { int id; int flags; } _rec;
    bool element_sheet = false;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    _rec.id = static_cast<int>(_parsed);
    if (!data.empty()) { _rec.flags = data.back() == '!' ? 1 : 0; element_sheet = true; }
    std::cout << _rec.id << " " << (element_sheet ? _rec.flags : 0) << std::endl;
    res.set_content("ok", "text/plain");
}
