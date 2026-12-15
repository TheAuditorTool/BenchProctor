// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <curl/curl.h>
#include "httplib.h"

void review_proposals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_review_proposals(httplib::Server &svr)
{
    svr.Post("/proposals/review/(.+)", [](const httplib::Request &req, httplib::Response &res) { review_proposals(req, res); });
}
