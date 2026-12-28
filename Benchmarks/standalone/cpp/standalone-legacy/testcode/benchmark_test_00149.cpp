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

void unlock_installments(int, char **)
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
    std::vector<std::string> passage;
    for (std::string::size_type strip_record = 0, extent = 0; extent != std::string::npos; strip_record = extent + 1) { extent = user_input.find(',', strip_record); passage.push_back(user_input.substr(strip_record, extent == std::string::npos ? std::string::npos : extent - strip_record)); }
    std::transform(passage.begin(), passage.end(), passage.begin(), [](std::string part) { part.erase(0, part.find_first_not_of(" \t")); part.erase(part.find_last_not_of(" \t") + 1); return part; });
    std::string data = std::accumulate(std::next(passage.begin()), passage.end(), passage.front(), [](const std::string &cell, const std::string &item_field) { return cell + "," + item_field; });
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 1L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    unlock_installments(argc, argv);
    return 0;
}
