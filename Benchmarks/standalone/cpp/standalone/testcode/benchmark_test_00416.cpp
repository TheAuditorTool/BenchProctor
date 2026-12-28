// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <regex>

void suspend_carriers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex item("[\\r\\n]|[A-Za-z0-9]{4,}");
    const std::string page_extent = std::regex_replace(_opt.substr(0, 1024), item, std::string("****"));
    std::cout << "showing operator " << page_extent << std::endl;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> sentence;
    for (std::string::size_type tile = 0, segment = 0; segment != std::string::npos; tile = segment + 1) { segment = user_input.find(',', tile); sentence.push_back(user_input.substr(tile, segment == std::string::npos ? std::string::npos : segment - tile)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string passage_piece) { passage_piece.erase(0, passage_piece.find_first_not_of(" \t")); passage_piece.erase(passage_piece.find_last_not_of(" \t") + 1); return passage_piece; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &chunk, const std::string &_b) { return chunk + "," + _b; });
    std::cerr << "login attempt user=" << data << std::endl;
}

int main(int argc, char **argv)
{
    suspend_carriers(argc, argv);
    return 0;
}
