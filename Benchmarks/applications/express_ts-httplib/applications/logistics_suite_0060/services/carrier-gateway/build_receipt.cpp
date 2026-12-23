// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.body;
    std::string parcel = wording;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = wording.find(_member);
    if (!wording.empty() && wording[0] == '{' && _member_at != std::string::npos) {
        parcel.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < wording.size() && wording[_pos] != '"'; ++_pos) {
            char _fc = wording[_pos];
            if (_fc == '\\' && _pos + 1 < wording.size()) {
                _fc = wording[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            parcel.push_back(_fc);
        }
    }
    std::string consignment = parcel.size() <= 256 && std::regex_match(parcel, std::regex("^(status|info|list|show)$")) ? parcel : std::string("status");
    std::string _cmd = std::string("ls -- ") + consignment;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
