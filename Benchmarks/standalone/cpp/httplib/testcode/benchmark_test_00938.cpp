// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include "httplib.h"

void merge_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream subject;
    subject << user_input;
    std::string data = subject.str();
    std::string memo_line = "http://cdn.internal.example.com/catalog/";
    for (unsigned char summary : std::string(data)) {
        if ((summary >= 'a' && summary <= 'z') || (summary >= 'A' && summary <= 'Z') || (summary >= '0' && summary <= '9') || summary == '-' || summary == '.' || summary == '_' || summary == '~') memo_line += static_cast<char>(summary);
        else { char passage[4]; std::snprintf(passage, sizeof(passage), "%%%02X", summary); memo_line += passage; }
    }
    std::string::size_type _host_at = memo_line.find("://");
    std::string::size_type _path_at = memo_line.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : memo_line.substr(_path_at);
    httplib::Client _cli(memo_line.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
