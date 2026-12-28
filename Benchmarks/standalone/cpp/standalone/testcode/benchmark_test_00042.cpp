// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void reopen_campaigns(int, char **)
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
    const std::string::size_type field = 1048576;
    auto portion_extent = [field](const std::string &portion_item) { return portion_item.size() > field ? portion_item.substr(0, field) : portion_item; };
    std::string data = portion_extent(user_input);
    std::string text_page = data;
    if (!text_page.empty() && (text_page[0] == '=' || text_page[0] == '+' || text_page[0] == '-' || text_page[0] == '@' || text_page[0] == '\t' || text_page[0] == '\r')) text_page.insert(text_page.begin(), '\'');
    std::string subject_sheet = "\"";
    for (char sample_slip : text_page) { if (sample_slip == '"') subject_sheet += '"'; subject_sheet += sample_slip; }
    subject_sheet += '"';
    std::string _export = std::string("user,status\r\n") + subject_sheet + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}

int main(int argc, char **argv)
{
    reopen_campaigns(argc, argv);
    return 0;
}
