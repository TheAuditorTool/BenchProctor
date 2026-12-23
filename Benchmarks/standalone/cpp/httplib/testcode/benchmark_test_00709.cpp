// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

struct ReviewStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    std::string row = "https://cdn.internal.example.com/catalog/";
    for (unsigned char portion_entry : _opt) {
        if ((portion_entry >= 'a' && portion_entry <= 'z') || (portion_entry >= 'A' && portion_entry <= 'Z') || (portion_entry >= '0' && portion_entry <= '9') || portion_entry == '-' || portion_entry == '.' || portion_entry == '_' || portion_entry == '~') row += static_cast<char>(portion_entry);
        else { char summary[4]; std::snprintf(summary, sizeof(summary), "%%%02X", portion_entry); row += summary; }
    }
    std::cout << "mirror=" << row << '\n';
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::unordered_map<std::string, std::string> subject = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto outline = subject.find(data);
    if (outline == subject.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string slot_batch = outline->second;
    CURLU *heading = curl_url();
    curl_url_set(heading, CURLUPART_URL, slot_batch.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, heading);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(heading);
    res.set_content("ok", "text/plain");
}
