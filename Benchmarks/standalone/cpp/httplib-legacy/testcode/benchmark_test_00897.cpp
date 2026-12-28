// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void rank_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string clause = "https://cdn.internal.example.com/catalog/";
    for (unsigned char heading_sheet : std::string(data)) {
        if ((heading_sheet >= 'a' && heading_sheet <= 'z') || (heading_sheet >= 'A' && heading_sheet <= 'Z') || (heading_sheet >= '0' && heading_sheet <= '9') || heading_sheet == '-' || heading_sheet == '.' || heading_sheet == '_' || heading_sheet == '~') clause += static_cast<char>(heading_sheet);
        else { char entry_record[4]; std::snprintf(entry_record, sizeof(entry_record), "%%%02X", heading_sheet); clause += entry_record; }
    }
    std::string _hurl = clause;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
