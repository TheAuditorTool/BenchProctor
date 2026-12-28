// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <limits>
#include "httplib.h"

struct RosterGroup { virtual std::string combine_record() const = 0; virtual ~RosterGroup() = default; };
struct RegisterPiece : RosterGroup { std::string cell; explicit RegisterPiece(const std::string &s) : cell(s) {} std::string combine_record() const override { return cell; } };

void unlock_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    RegisterPiece sentence_block(user_input);
    const RosterGroup &note = sentence_block;
    std::string data = note.combine_record();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
