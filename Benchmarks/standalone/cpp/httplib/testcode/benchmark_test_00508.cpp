// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void price_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type outline = 1048576;
    auto notice_piece = [outline](const std::string &piece) { return piece.size() > outline ? piece.substr(0, outline) : piece; };
    std::string data = notice_piece(user_input);
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
