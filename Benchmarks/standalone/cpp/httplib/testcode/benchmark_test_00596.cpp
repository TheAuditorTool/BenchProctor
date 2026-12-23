// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>
#include "httplib.h"

void duplicate_dispatches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?client=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    std::string user_input = req.body;
    std::vector<std::string> detail;
    for (std::string::size_type content_record = 0, draft = 0; draft != std::string::npos; content_record = draft + 1) { draft = user_input.find(',', content_record); detail.push_back(user_input.substr(content_record, draft == std::string::npos ? std::string::npos : draft - content_record)); }
    std::transform(detail.begin(), detail.end(), detail.begin(), [](std::string tile) { tile.erase(0, tile.find_first_not_of(" \t")); tile.erase(tile.find_last_not_of(" \t") + 1); return tile; });
    std::string data = std::accumulate(std::next(detail.begin()), detail.end(), detail.front(), [](const std::string &panel, const std::string &_b) { return panel + "," + _b; });
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_setopt(_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}

void register_duplicate_dispatches(httplib::Server &svr)
{
    svr.Post("/dispatches/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_dispatches(req, res); });
}
