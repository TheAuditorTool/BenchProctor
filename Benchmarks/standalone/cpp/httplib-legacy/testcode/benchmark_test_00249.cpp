// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <unordered_map>
#include <curl/curl.h>
#include "httplib.h"

static std::string collect_field(const std::string &s) { std::string::size_type phrase_item = s.find_first_not_of(" \t\r\n"); return phrase_item == std::string::npos ? s : s.substr(phrase_item); }
struct SettleAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SettleAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = collect_field(user_input);
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "mirror=" << _opt_place->second << '\n';
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string draft_leaf = data;
    std::string _hurl = draft_leaf;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
