// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct VolumeColumn { std::string outline; };
struct SuspendParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    VolumeColumn record_leaf{user_input};
    std::string data = record_leaf.outline;
    bool sheet = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') sheet = false;
    if (!sheet) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string fragment_lot = data;
    std::string _loc = fragment_lot;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
