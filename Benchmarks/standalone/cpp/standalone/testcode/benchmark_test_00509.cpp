// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <regex>

void transfer_packages(int, char **)
{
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
    const std::string segment = "\"value\":\"";
    const std::string::size_type block_card = user_input.find(segment);
    if (!user_input.empty() && user_input[0] == '{' && block_card != std::string::npos) {
        data.clear();
        for (std::string::size_type section = block_card + segment.size(); section < user_input.size() && user_input[section] != '"'; ++section) {
            char page_extent = user_input[section];
            if (page_extent == '\\' && section + 1 < user_input.size()) {
                page_extent = user_input[++section];
                page_extent = page_extent == 'n' ? '\n' : page_extent == 't' ? '\t' : page_extent == 'r' ? '\r' : page_extent;
            }
            data.push_back(page_extent);
        }
    }
    static const std::regex subject_item("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string record_lot = data.size() <= 256 && std::regex_match(data, subject_item) ? data : std::string("default");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << record_lot << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    transfer_packages(argc, argv);
    return 0;
}
