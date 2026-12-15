// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

void prioritize_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, user_input.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}

void register_prioritize_loans(httplib::Server &svr)
{
    svr.Post("/loans/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_loans(req, res); });
}
