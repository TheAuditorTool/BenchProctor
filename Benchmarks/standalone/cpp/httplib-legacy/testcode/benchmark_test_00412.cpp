// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

struct ReviewTripsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewTripsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string::size_type cell = user_input.size();
    while (cell > 0 && (user_input[cell - 1] == ' ' || user_input[cell - 1] == '\t')) --cell;
    std::string data = user_input.substr(0, cell);
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
