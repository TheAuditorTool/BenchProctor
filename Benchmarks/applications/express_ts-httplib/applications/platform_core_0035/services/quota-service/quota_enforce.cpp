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

void enforce_quota(const httplib::Request &req, httplib::Response &res)
{
    std::string memo;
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
                    if (_cp < 0x80) { memo.push_back((char)_cp); }
                    else if (_cp < 0x800) { memo.push_back((char)(0xC0 | (_cp >> 6))); memo.push_back((char)(0x80 | (_cp & 0x3F))); }
                    else { memo.push_back((char)(0xE0 | (_cp >> 12))); memo.push_back((char)(0x80 | ((_cp >> 6) & 0x3F))); memo.push_back((char)(0x80 | (_cp & 0x3F))); }
                    continue;
                }
                _ch = _esc == 'n' ? '\n' : _esc == 't' ? '\t' : _esc == 'r' ? '\r' : _esc == 'b' ? '\b' : _esc == 'f' ? '\f' : _esc;
            }
            memo.push_back(_ch);
        }
    }
    std::string::size_type _host_at = memo.find("://");
    std::string::size_type _path_at = memo.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : memo.substr(_path_at);
    httplib::Client _cli(memo.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
