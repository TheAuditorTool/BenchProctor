// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/md5.h>

void rate_timesheets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> block;
    for (std::string::size_type title_line = 0, paragraph = 0; paragraph != std::string::npos; title_line = paragraph + 1) { paragraph = user_input.find(',', title_line); block.push_back(user_input.substr(title_line, paragraph == std::string::npos ? std::string::npos : paragraph - title_line)); }
    std::transform(block.begin(), block.end(), block.begin(), [](std::string entry) { entry.erase(0, entry.find_first_not_of(" \t")); entry.erase(entry.find_last_not_of(" \t") + 1); return entry; });
    std::string data = std::accumulate(std::next(block.begin()), block.end(), block.front(), [](const std::string &row, const std::string &piece_unit) { return row + "," + piece_unit; });
    MD5_CTX summary;
    unsigned char _digest[16];
    MD5_Init(&summary);
    MD5_Update(&summary, data.data(), data.size());
    MD5_Final(_digest, &summary);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    rate_timesheets(argc, argv);
    return 0;
}
