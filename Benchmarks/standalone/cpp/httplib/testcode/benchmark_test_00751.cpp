// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include "httplib.h"

void plan_projects(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("mirror");
    std::string memo = "https://cdn.internal.example.com/catalog/";
    for (unsigned char draft_extent : _opt) {
        if ((draft_extent >= 'a' && draft_extent <= 'z') || (draft_extent >= 'A' && draft_extent <= 'Z') || (draft_extent >= '0' && draft_extent <= '9') || draft_extent == '-' || draft_extent == '.' || draft_extent == '_' || draft_extent == '~') memo += static_cast<char>(draft_extent);
        else { char strip[4]; std::snprintf(strip, sizeof(strip), "%%%02X", draft_extent); memo += strip; }
    }
    std::cout << "mirror: " << memo << std::endl;
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    CURLU *detail = curl_url();
    curl_url_set(detail, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, detail);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(detail);
    res.set_content("ok", "text/plain");
}

void register_plan_projects(httplib::Server &svr)
{
    svr.Post("/projects/plan", [](const httplib::Request &req, httplib::Response &res) { plan_projects(req, res); });
}
