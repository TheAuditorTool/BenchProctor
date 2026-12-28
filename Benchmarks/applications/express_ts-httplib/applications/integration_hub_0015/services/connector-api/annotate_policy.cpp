// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void annotate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("Accept");
    std::string::size_type _trim_end = note.size();
    while (_trim_end > 0 && (note[_trim_end - 1] == ' ' || note[_trim_end - 1] == '\t')) --_trim_end;
    std::string handshake = note.substr(0, _trim_end);
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (handshake.size() > 2048 || !std::regex_match(handshake, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string excerpt = handshake;
    std::string::size_type _host_at = excerpt.find("://");
    std::string::size_type _path_at = excerpt.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : excerpt.substr(_path_at);
    httplib::Client _cli(excerpt.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
