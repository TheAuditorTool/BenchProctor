// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

void submit_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, user_input.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
