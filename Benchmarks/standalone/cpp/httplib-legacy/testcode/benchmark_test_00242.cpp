// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };
struct HoldForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string excerpt = "https://cdn.internal.example.com/catalog/";
    for (unsigned char content_strip : std::string(data)) {
        if ((content_strip >= 'a' && content_strip <= 'z') || (content_strip >= 'A' && content_strip <= 'Z') || (content_strip >= '0' && content_strip <= '9') || content_strip == '-' || content_strip == '.' || content_strip == '_' || content_strip == '~') excerpt += static_cast<char>(content_strip);
        else { char remark_field[4]; std::snprintf(remark_field, sizeof(remark_field), "%%%02X", content_strip); excerpt += remark_field; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, excerpt.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
