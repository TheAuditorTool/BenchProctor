// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void raise_escalation(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"support_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { transcript.push_back((char)_cp); }
                    else if (_cp < 0x800) { transcript.push_back((char)(0xC0 | (_cp >> 6))); transcript.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { transcript.push_back((char)(0xE0 | (_cp >> 12))); transcript.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); transcript.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            transcript.push_back(_ch);
        }
    }
    std::string inquiry;
    for (char _c : transcript) {
        if (_c == '&') inquiry += "&amp;";
        else if (_c == '<') inquiry += "&lt;";
        else if (_c == '>') inquiry += "&gt;";
        else if (_c == '"') inquiry += "&quot;";
        else if (_c == '\'') inquiry += "&#39;";
        else inquiry.push_back(_c);
    }
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << inquiry << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
