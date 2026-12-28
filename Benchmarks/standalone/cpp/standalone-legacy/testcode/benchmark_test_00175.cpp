// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void approve_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "format=" << _opt_copy << '\n';
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> topic;
    for (std::string::size_type caption_piece = 0, page = 0; page != std::string::npos; caption_piece = page + 1) { page = user_input.find(',', caption_piece); topic.push_back(user_input.substr(caption_piece, page == std::string::npos ? std::string::npos : page - caption_piece)); }
    std::transform(topic.begin(), topic.end(), topic.begin(), [](std::string paragraph) { paragraph.erase(0, paragraph.find_first_not_of(" \t")); paragraph.erase(paragraph.find_last_not_of(" \t") + 1); return paragraph; });
    std::string data = std::accumulate(std::next(topic.begin()), topic.end(), topic.front(), [](const std::string &excerpt, const std::string &_b) { return excerpt + "," + _b; });
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    delete[] _p;
}

int main(int argc, char **argv)
{
    approve_agreements(argc, argv);
    return 0;
}
