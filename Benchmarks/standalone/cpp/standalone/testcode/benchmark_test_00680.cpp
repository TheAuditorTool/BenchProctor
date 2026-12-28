// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void confirm_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "listing: " << _opt_copy.get() << std::endl;
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::vector<std::string> card;
    for (std::string::size_type extent_tile = 0, fragment = 0; fragment != std::string::npos; extent_tile = fragment + 1) { fragment = user_input.find(',', extent_tile); card.push_back(user_input.substr(extent_tile, fragment == std::string::npos ? std::string::npos : fragment - extent_tile)); }
    std::transform(card.begin(), card.end(), card.begin(), [](std::string draft) { draft.erase(0, draft.find_first_not_of(" \t")); draft.erase(draft.find_last_not_of(" \t") + 1); return draft; });
    std::string data = std::accumulate(std::next(card.begin()), card.end(), card.front(), [](const std::string &remark, const std::string &_b) { return remark + "," + _b; });
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
}

int main(int argc, char **argv)
{
    confirm_trainings(argc, argv);
    return 0;
}
