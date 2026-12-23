// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_canary(const httplib::Request &req, httplib::Response &res)
{
    std::string paragraph = req.body;
    std::string tagline = paragraph;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = paragraph.find(_member);
    if (!paragraph.empty() && paragraph[0] == '{' && _member_at != std::string::npos) {
        tagline.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < paragraph.size() && paragraph[_pos] != '"'; ++_pos) {
            char _fc = paragraph[_pos];
            if (_fc == '\\' && _pos + 1 < paragraph.size()) {
                _fc = paragraph[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            tagline.push_back(_fc);
        }
    }
    std::string wording = (tagline == "/bin/echo" || tagline == "/bin/cat") ? tagline : std::string("/bin/echo");
    FILE *_p = popen(wording.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
