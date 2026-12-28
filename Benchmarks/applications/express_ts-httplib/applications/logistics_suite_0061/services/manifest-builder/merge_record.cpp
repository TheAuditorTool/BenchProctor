// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void merge_record(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("Authorization");
    const std::vector<std::string> _candidates = {subject, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string parcel = _kept != _candidates.end() ? *_kept : std::string();
    std::string::size_type _host_at = parcel.find("://");
    std::string::size_type _path_at = parcel.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : parcel.substr(_path_at);
    httplib::Client _cli(parcel.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
