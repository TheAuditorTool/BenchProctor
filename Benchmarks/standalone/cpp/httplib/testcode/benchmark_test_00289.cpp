// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

void reschedule_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 0L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_reschedule_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_memberships(req, res); });
}
