// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.body;
    std::string persona = note;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = note.find(_member);
    if (!note.empty() && note[0] == '{' && _member_at != std::string::npos) {
        persona.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < note.size() && note[_pos] != '"'; ++_pos) {
            char _fc = note[_pos];
            if (_fc == '\\' && _pos + 1 < note.size()) {
                _fc = note[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            persona.push_back(_fc);
        }
    }
    std::string handshake = (persona == "/bin/echo" || persona == "/bin/cat") ? persona : std::string("/bin/echo");
    std::string _script = handshake + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
