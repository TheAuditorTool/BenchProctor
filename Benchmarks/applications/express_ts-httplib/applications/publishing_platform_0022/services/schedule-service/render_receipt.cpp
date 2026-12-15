// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void render_receipt(const httplib::Request &, httplib::Response &res)
{
    std::string notice;
    CURL *notice_c = curl_easy_init();
    curl_easy_setopt(notice_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(notice_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(notice_c, CURLOPT_WRITEDATA, &notice);
    curl_easy_perform(notice_c);
    curl_easy_cleanup(notice_c);
    std::string addendum;
    if (!notice.empty()) addendum = notice;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (addendum.size() > 2048 || !std::regex_match(addendum, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string byline = addendum;
    std::string::size_type _host_at = byline.find("://");
    std::string::size_type _path_at = byline.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : byline.substr(_path_at);
    httplib::Client _cli(byline.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
