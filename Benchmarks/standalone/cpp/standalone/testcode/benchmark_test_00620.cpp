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

void approve_memberships(int, char **)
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
    std::vector<std::string> cell_sheet;
    for (std::string::size_type draft = 0, card = 0; card != std::string::npos; draft = card + 1) { card = user_input.find(',', draft); cell_sheet.push_back(user_input.substr(draft, card == std::string::npos ? std::string::npos : card - draft)); }
    std::transform(cell_sheet.begin(), cell_sheet.end(), cell_sheet.begin(), [](std::string fragment) { fragment.erase(0, fragment.find_first_not_of(" \t")); fragment.erase(fragment.find_last_not_of(" \t") + 1); return fragment; });
    std::string data = std::accumulate(std::next(cell_sheet.begin()), cell_sheet.end(), cell_sheet.front(), [](const std::string &excerpt_batch, const std::string &_b) { return excerpt_batch + "," + _b; });
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
}

int main(int argc, char **argv)
{
    approve_memberships(argc, argv);
    return 0;
}
