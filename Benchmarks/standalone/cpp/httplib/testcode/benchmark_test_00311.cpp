// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include <curl/curl.h>
#include "httplib.h"

void show_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string arg = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(data)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') arg += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); arg += _esc; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, arg.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}

void register_show_trips(httplib::Server &svr)
{
    svr.Post("/trips/show", [](const httplib::Request &req, httplib::Response &res) { show_trips(req, res); });
}
