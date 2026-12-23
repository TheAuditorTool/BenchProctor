// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>

void notify_donations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> summary_line;
    for (std::string::size_type element = 0, strip = 0; strip != std::string::npos; element = strip + 1) { strip = user_input.find(',', element); summary_line.push_back(user_input.substr(element, strip == std::string::npos ? std::string::npos : strip - element)); }
    std::transform(summary_line.begin(), summary_line.end(), summary_line.begin(), [](std::string portion) { portion.erase(0, portion.find_first_not_of(" \t")); portion.erase(portion.find_last_not_of(" \t") + 1); return portion; });
    std::string data = std::accumulate(std::next(summary_line.begin()), summary_line.end(), summary_line.front(), [](const std::string &panel_slip, const std::string &chunk) { return panel_slip + "," + chunk; });
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
