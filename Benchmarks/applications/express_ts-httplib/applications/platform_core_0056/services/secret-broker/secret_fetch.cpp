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

void fetch_secret(const httplib::Request &req, httplib::Response &res)
{
    std::string headline;
    {
        const std::string &_body = req.body;
        std::string::size_type _k = _body.find("\"platform_payload\"");
        std::string::size_type _c = _k == std::string::npos ? _k : _body.find(':', _k);
        std::string::size_type _s = _c == std::string::npos ? _c : _body.find('"', _c);
        for (std::string::size_type _i = _s == std::string::npos ? _body.size() : _s + 1; _i < _body.size() && _body[_i] != '"'; ++_i) {
            char _ch = _body[_i];
            if (_ch == '\\' && _i + 1 < _body.size()) {
                char _esc = _body[++_i];
                if (_esc == 'u' && _i + 4 < _body.size()) {
                    unsigned long _cp = std::strtoul(_body.substr(_i + 1, 4).c_str(), nullptr, 16);
                    _i += 4;
                    if (_cp < 0x80) { headline.push_back((char)_cp); }
                    else if (_cp < 0x800) { headline.push_back((char)(0xC0 | (_cp >> 6))); headline.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { headline.push_back((char)(0xE0 | (_cp >> 12))); headline.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); headline.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            headline.push_back(_ch);
        }
    }
    std::string handshake;
    for (char _c : headline) {
        if (_c == '&') handshake += "&amp;";
        else if (_c == '<') handshake += "&lt;";
        else if (_c == '>') handshake += "&gt;";
        else if (_c == '"') handshake += "&quot;";
        else if (_c == '\'') handshake += "&#39;";
        else handshake.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, handshake);
        _at += handshake.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
