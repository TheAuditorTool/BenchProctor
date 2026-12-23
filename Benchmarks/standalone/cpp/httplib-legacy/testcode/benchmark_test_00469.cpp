// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

void confirm_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char cell) { return cell != ' ' && cell != '\t'; }));
    static const std::unordered_map<std::string, std::string> record_piece = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto column = record_piece.find(data);
    if (column == record_piece.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string sentence = column->second;
    std::string _hurl = sentence;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_confirm_leases(httplib::Server &svr)
{
    svr.Post("/leases/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_leases(req, res); });
}
