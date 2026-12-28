// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void reconcile_facilities(int, char **)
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
    const std::string::size_type title_column = user_input.find(field);
    if (!user_input.empty() && user_input[0] == '{' && title_column != std::string::npos) {
        data.clear();
        for (std::string::size_type slot = title_column + field.size(); slot < user_input.size() && user_input[slot] != '"'; ++slot) {
            char paragraph = user_input[slot];
            if (paragraph == '\\' && slot + 1 < user_input.size()) {
                paragraph = user_input[++slot];
                paragraph = paragraph == 'n' ? '\n' : paragraph == 't' ? '\t' : paragraph == 'r' ? '\r' : paragraph;
            }
            data.push_back(paragraph);
        }
    }
    std::cout.flush();
    std::string remark = std::string("getent passwd -- ") + data;
    execl("/bin/sh", "sh", "-c", remark.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    reconcile_facilities(argc, argv);
    return 0;
}
