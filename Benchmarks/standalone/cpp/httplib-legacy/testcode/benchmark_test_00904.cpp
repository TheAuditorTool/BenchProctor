// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

static std::string present_field(const std::string &s) { std::string::size_type part = s.find_first_not_of(" \t\r\n"); return part == std::string::npos ? s : s.substr(part); }

void restore_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = present_field(user_input);
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "mirror=" << _opt_place->second << '\n';
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
