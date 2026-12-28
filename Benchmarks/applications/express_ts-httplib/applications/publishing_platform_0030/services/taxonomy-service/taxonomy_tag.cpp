// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void tag_taxonomy(const httplib::Request &req, httplib::Response &res)
{
    std::string citation;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"publishing_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { citation.push_back((char)_cp); }
                    else if (_cp < 0x800) { citation.push_back((char)(0xC0 | (_cp >> 6))); citation.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { citation.push_back((char)(0xE0 | (_cp >> 12))); citation.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); citation.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            citation.push_back(_ch);
        }
    }
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string addendum = citation.size() <= 256 && std::regex_match(citation, _re) ? citation : std::string("default");
    std::string _cmd = std::string("ping -c 1 -- ") + addendum;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
