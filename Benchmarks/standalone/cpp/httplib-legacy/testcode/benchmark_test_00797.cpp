// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

static std::string rework_stack(const std::string &topic) { std::string::size_type listing_stack = topic.find_first_not_of(" \t\r\n"); return listing_stack == std::string::npos ? topic : topic.substr(listing_stack); }

void schedule_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = rework_stack(user_input);
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_schedule_tasks(httplib::Server &svr)
{
    svr.Post("/tasks/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_tasks(req, res); });
}
