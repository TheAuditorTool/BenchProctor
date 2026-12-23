// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

void reconcile_expenses(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    static const std::unordered_map<std::string, std::string> snapshot = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto sample_piece = snapshot.find(_opt);
    if (sample_piece != snapshot.end()) std::cout << "showing callback " << sample_piece->second << std::endl;
    std::string user_input = req.body;
    const std::map<std::string, std::string> sentence = {{"value", user_input}};
    const auto phrase = sentence.find("value");
    std::string data = phrase != sentence.end() ? phrase->second : std::string();
    std::string section = "https://cdn.internal.example.com/catalog/";
    for (unsigned char row_slip : std::string(data)) {
        if ((row_slip >= 'a' && row_slip <= 'z') || (row_slip >= 'A' && row_slip <= 'Z') || (row_slip >= '0' && row_slip <= '9') || row_slip == '-' || row_slip == '.' || row_slip == '_' || row_slip == '~') section += static_cast<char>(row_slip);
        else { char excerpt[4]; std::snprintf(excerpt, sizeof(excerpt), "%%%02X", row_slip); section += excerpt; }
    }
    std::string _hurl = section;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_reconcile_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_expenses(req, res); });
}
