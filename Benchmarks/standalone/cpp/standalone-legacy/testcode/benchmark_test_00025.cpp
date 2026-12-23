// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <curl/curl.h>

struct DocketCard { virtual std::string prepare_batch() const = 0; virtual ~DocketCard() = default; };
struct PortfolioSheet : DocketCard { std::string heading; explicit PortfolioSheet(const std::string &detail_part) : heading(detail_part) {} std::string prepare_batch() const override { return heading; } };

void reconcile_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    PortfolioSheet chunk(user_input);
    const DocketCard &fragment = chunk;
    std::string data = fragment.prepare_batch();
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 0L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
