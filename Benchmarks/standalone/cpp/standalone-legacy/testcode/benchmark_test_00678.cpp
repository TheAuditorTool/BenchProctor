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

void confirm_patients(int, char **)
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
    std::vector<std::string> excerpt;
    for (std::string::size_type panel_tile = 0, subject = 0; subject != std::string::npos; panel_tile = subject + 1) { subject = user_input.find(',', panel_tile); excerpt.push_back(user_input.substr(panel_tile, subject == std::string::npos ? std::string::npos : subject - panel_tile)); }
    std::transform(excerpt.begin(), excerpt.end(), excerpt.begin(), [](std::string page) { page.erase(0, page.find_first_not_of(" \t")); page.erase(page.find_last_not_of(" \t") + 1); return page; });
    std::string data = std::accumulate(std::next(excerpt.begin()), excerpt.end(), excerpt.front(), [](const std::string &paragraph, const std::string &_b) { return paragraph + "," + _b; });
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    _p = nullptr;
}

int main(int argc, char **argv)
{
    confirm_patients(argc, argv);
    return 0;
}
