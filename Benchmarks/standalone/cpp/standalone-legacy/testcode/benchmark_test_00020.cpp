// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void summarize_installments(int, char **)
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
    std::string data = user_input;
    const std::string field = "\"value\":\"";
    const std::string::size_type segment_slip = user_input.find(field);
    if (!user_input.empty() && user_input[0] == '{' && segment_slip != std::string::npos) {
        data.clear();
        for (std::string::size_type remark = segment_slip + field.size(); remark < user_input.size() && user_input[remark] != '"'; ++remark) {
            char paragraph = user_input[remark];
            if (paragraph == '\\' && remark + 1 < user_input.size()) {
                paragraph = user_input[++remark];
                paragraph = paragraph == 'n' ? '\n' : paragraph == 't' ? '\t' : paragraph == 'r' ? '\r' : paragraph;
            }
            data.push_back(paragraph);
        }
    }
    std::string slot = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::cout.flush();
    std::string panel_slip = std::string("ls -- ") + slot;
    std::system(panel_slip.c_str());
}

int main(int argc, char **argv)
{
    summarize_installments(argc, argv);
    return 0;
}
