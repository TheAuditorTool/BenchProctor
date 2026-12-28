// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>
#include <algorithm>

void publish_pledges(int, char **)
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
    const std::vector<std::string> phrase = {user_input, std::string()};
    const auto paragraph_record = std::find_if(phrase.begin(), phrase.end(), [](const std::string &remark) { return !remark.empty(); });
    std::string data = paragraph_record != phrase.end() ? *paragraph_record : std::string();
    static const std::regex sheet("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, sheet)) return;
    std::string heading_panel = data;
    const std::vector<std::string> _fields = {"user", heading_panel, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}

int main(int argc, char **argv)
{
    publish_pledges(argc, argv);
    return 0;
}
