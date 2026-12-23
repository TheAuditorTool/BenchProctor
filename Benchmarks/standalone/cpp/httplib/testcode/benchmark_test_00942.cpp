// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <curl/curl.h>
#include "httplib.h"

void plan_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char passage : user_input) { if (passage == '\0') break; data.push_back(passage); }
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column_leaf = data;
    CURLU *subject = curl_url();
    curl_url_set(subject, CURLUPART_URL, column_leaf.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, subject);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(subject);
    res.set_content("ok", "text/plain");
}

void register_plan_prices(httplib::Server &svr)
{
    svr.Post("/prices/plan", [](const httplib::Request &req, httplib::Response &res) { plan_prices(req, res); });
}
