// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

void publish_leases(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    static const std::unordered_map<std::string, std::string> section = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto section_piece = section.find(_opt);
    if (section_piece != section.end()) std::cout << "showing callback " << section_piece->second << std::endl;
    std::string user_input = req.body;
    const std::map<std::string, std::string> sentence = {{"value", user_input}};
    const auto column = sentence.find("value");
    std::string data = column != sentence.end() ? column->second : std::string();
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_publish_leases(httplib::Server &svr)
{
    svr.Post("/leases/publish", [](const httplib::Request &req, httplib::Response &res) { publish_leases(req, res); });
}
