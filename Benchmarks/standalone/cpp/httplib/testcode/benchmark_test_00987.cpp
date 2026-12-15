// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

struct UpdateProgramsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdateProgramsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + user_input;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
