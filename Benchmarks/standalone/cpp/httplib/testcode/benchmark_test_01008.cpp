// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include "httplib.h"

void split_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char sheet : user_input) { if (sheet == '\0') break; data.push_back(sheet); }
    std::string cell_card = "https://cdn.internal.example.com/catalog/";
    for (unsigned char sheet : std::string(data)) {
        if ((sheet >= 'a' && sheet <= 'z') || (sheet >= 'A' && sheet <= 'Z') || (sheet >= '0' && sheet <= '9') || sheet == '-' || sheet == '.' || sheet == '_' || sheet == '~') cell_card += static_cast<char>(sheet);
        else { char outline[4]; std::snprintf(outline, sizeof(outline), "%%%02X", sheet); cell_card += outline; }
    }
    CURLU *row = curl_url();
    curl_url_set(row, CURLUPART_URL, cell_card.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, row);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(row);
    res.set_content("ok", "text/plain");
}

void register_split_portfolios(httplib::Server &svr)
{
    svr.Post("/portfolios/split", [](const httplib::Request &req, httplib::Response &res) { split_portfolios(req, res); });
}
