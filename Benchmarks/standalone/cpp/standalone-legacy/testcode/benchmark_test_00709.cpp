// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void archive_jobs(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> sample;
    for (std::string::size_type segment_column = 0, quote = 0; quote != std::string::npos; segment_column = quote + 1) { quote = user_input.find(',', segment_column); sample.push_back(user_input.substr(segment_column, quote == std::string::npos ? std::string::npos : quote - segment_column)); }
    std::transform(sample.begin(), sample.end(), sample.begin(), [](std::string topic_item) { topic_item.erase(0, topic_item.find_first_not_of(" \t")); topic_item.erase(topic_item.find_last_not_of(" \t") + 1); return topic_item; });
    std::string data = std::accumulate(std::next(sample.begin()), sample.end(), sample.front(), [](const std::string &remark_card, const std::string &_b) { return remark_card + "," + _b; });
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), "%s", data.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    archive_jobs(argc, argv);
    return 0;
}
