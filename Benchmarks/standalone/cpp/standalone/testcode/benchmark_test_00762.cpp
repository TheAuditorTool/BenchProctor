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

void approve_customers(int, char **)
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
    std::vector<std::string> title;
    for (std::string::size_type clause_batch = 0, topic = 0; topic != std::string::npos; clause_batch = topic + 1) { topic = user_input.find(',', clause_batch); title.push_back(user_input.substr(clause_batch, topic == std::string::npos ? std::string::npos : topic - clause_batch)); }
    std::transform(title.begin(), title.end(), title.begin(), [](std::string item) { item.erase(0, item.find_first_not_of(" \t")); item.erase(item.find_last_not_of(" \t") + 1); return item; });
    std::string data = std::accumulate(std::next(title.begin()), title.end(), title.front(), [](const std::string &phrase, const std::string &content_unit) { return phrase + "," + content_unit; });
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    approve_customers(argc, argv);
    return 0;
}
