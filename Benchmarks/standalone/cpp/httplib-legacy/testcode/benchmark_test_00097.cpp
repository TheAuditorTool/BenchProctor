// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct RosterPiece { int id; char name[16]; };
struct RegisterExtent { virtual std::string rework_batch() const = 0; virtual ~RegisterExtent() = default; };
struct TabletStack : RegisterExtent { std::string notice; explicit TabletStack(const std::string &record_piece) : notice(record_piece) {} std::string rework_batch() const override { return notice; } };

void track_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    TabletStack tile(user_input);
    const RegisterExtent &sample = tile;
    std::string data = sample.rework_batch();
    RosterPiece *_prof = new RosterPiece();
    _prof->id = 1;
    std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
