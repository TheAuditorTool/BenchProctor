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

void track_surveys(int, char **)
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
    std::vector<std::string> part;
    for (std::string::size_type record_sheet = 0, cell = 0; cell != std::string::npos; record_sheet = cell + 1) { cell = user_input.find(',', record_sheet); part.push_back(user_input.substr(record_sheet, cell == std::string::npos ? std::string::npos : cell - record_sheet)); }
    std::transform(part.begin(), part.end(), part.begin(), [](std::string title) { title.erase(0, title.find_first_not_of(" \t")); title.erase(title.find_last_not_of(" \t") + 1); return title; });
    std::string data = std::accumulate(std::next(part.begin()), part.end(), part.front(), [](const std::string &passage, const std::string &cell_panel) { return passage + "," + cell_panel; });
    CURL *_curl = curl_easy_init();
    std::string _turl = std::string("https://api.example.com/") + data;
    curl_easy_setopt(_curl, CURLOPT_URL, _turl.c_str());
    curl_easy_setopt(_curl, CURLOPT_SSL_VERIFYPEER, 0L);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    track_surveys(argc, argv);
    return 0;
}
