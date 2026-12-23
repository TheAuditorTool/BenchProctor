// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/md5.h>

void resume_loans(int, char **)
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
    std::vector<std::string> remark;
    for (std::string::size_type summary_batch = 0, column = 0; column != std::string::npos; summary_batch = column + 1) { column = user_input.find(',', summary_batch); remark.push_back(user_input.substr(summary_batch, column == std::string::npos ? std::string::npos : column - summary_batch)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string heading) { heading.erase(0, heading.find_first_not_of(" \t")); heading.erase(heading.find_last_not_of(" \t") + 1); return heading; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &panel, const std::string &_b) { return panel + "," + _b; });
    MD5_CTX outline_slip;
    unsigned char _digest[16];
    MD5_Init(&outline_slip);
    MD5_Update(&outline_slip, data.data(), data.size());
    MD5_Final(_digest, &outline_slip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
