// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void extend_milestones(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::string::size_type card = 1048576;
    auto excerpt_group = [card](const std::string &passage) { return passage.size() > card ? passage.substr(0, card) : passage; };
    std::string data = excerpt_group(user_input);
    static const char *section[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string topic = "report.pdf";
    for (const char *listing_strip : section) if (data == listing_strip) { topic = listing_strip; break; }
    std::string memo = std::string("/var/app/data/") + topic;
    std::rename("/var/app/staging/upload.part", memo.c_str());
}
