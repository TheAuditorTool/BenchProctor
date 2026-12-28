// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/md5.h>

void reopen_tours(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> caption;
    for (std::string::size_type cell_unit = 0, draft = 0; draft != std::string::npos; cell_unit = draft + 1) { draft = user_input.find(',', cell_unit); caption.push_back(user_input.substr(cell_unit, draft == std::string::npos ? std::string::npos : draft - cell_unit)); }
    std::transform(caption.begin(), caption.end(), caption.begin(), [](std::string portion) { portion.erase(0, portion.find_first_not_of(" \t")); portion.erase(portion.find_last_not_of(" \t") + 1); return portion; });
    std::string data = std::accumulate(std::next(caption.begin()), caption.end(), caption.front(), [](const std::string &title_column, const std::string &_b) { return title_column + "," + _b; });
    MD5_CTX memo_panel;
    unsigned char _digest[16];
    MD5_Init(&memo_panel);
    MD5_Update(&memo_panel, data.data(), data.size());
    MD5_Final(_digest, &memo_panel);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    reopen_tours(argc, argv);
    return 0;
}
