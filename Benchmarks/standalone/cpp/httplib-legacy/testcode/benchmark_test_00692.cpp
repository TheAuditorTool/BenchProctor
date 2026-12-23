// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include "httplib.h"

static std::string present_card(const std::string &field) { std::string::size_type sheet_lot = field.find_first_not_of(" \t\r\n"); return sheet_lot == std::string::npos ? field : field.substr(sheet_lot); }

void lock_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = present_card(user_input);
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 0L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_lock_lots(httplib::Server &svr)
{
    svr.Post("/lots/lock", [](const httplib::Request &req, httplib::Response &res) { lock_lots(req, res); });
}
