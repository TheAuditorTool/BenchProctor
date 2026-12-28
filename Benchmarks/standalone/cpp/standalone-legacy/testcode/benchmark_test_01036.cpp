// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void finalize_budgets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> column;
    for (std::string::size_type cell_block = 0, entry = 0; entry != std::string::npos; cell_block = entry + 1) { entry = user_input.find(',', cell_block); column.push_back(user_input.substr(cell_block, entry == std::string::npos ? std::string::npos : entry - cell_block)); }
    std::transform(column.begin(), column.end(), column.begin(), [](std::string sample) { sample.erase(0, sample.find_first_not_of(" \t")); sample.erase(sample.find_last_not_of(" \t") + 1); return sample; });
    std::string data = std::accumulate(std::next(column.begin()), column.end(), column.front(), [](const std::string &summary, const std::string &_b) { return summary + "," + _b; });
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
}

int main(int argc, char **argv)
{
    finalize_budgets(argc, argv);
    return 0;
}
