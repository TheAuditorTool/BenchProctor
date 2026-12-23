// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct NotebookBatch { int id; char name[16]; };
struct RosterPart { virtual std::string rework_strip() const = 0; virtual ~RosterPart() = default; };
struct TabletBatch : RosterPart { std::string piece; explicit TabletBatch(const std::string &subject_part) : piece(subject_part) {} std::string rework_strip() const override { return piece; } };

void reassign_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    TabletBatch sample(user_input);
    const RosterPart &tile = sample;
    std::string data = tile.rework_strip();
    NotebookBatch *_prof = new NotebookBatch();
    _prof->id = 1;
    if (data.size() < sizeof(_prof->name)) std::strcpy(_prof->name, data.c_str());
    std::cout << _prof->id << " " << _prof->name << std::endl;
    delete _prof;
    res.set_content("ok", "text/plain");
}
