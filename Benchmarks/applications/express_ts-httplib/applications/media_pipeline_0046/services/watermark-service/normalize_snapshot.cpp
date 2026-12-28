// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("field");
    std::string montage = remark;
    montage.erase(montage.begin(), std::find_if(montage.begin(), montage.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (montage.size() > 2048 || !std::regex_match(montage, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string rendition = montage;
    std::string::size_type _host_at = rendition.find("://");
    std::string::size_type _path_at = rendition.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : rendition.substr(_path_at);
    httplib::Client _cli(rendition.substr(0, _path_at));
    auto _reply = _cli.Get(_target);
    if (_reply) res.set_content(_reply->body, "text/plain");
}
