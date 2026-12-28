// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>

void update_clinics(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::vector<std::string> paragraph = {user_input, std::string()};
    const auto sentence_row = std::find_if(paragraph.begin(), paragraph.end(), [](const std::string &draft) { return !draft.empty(); });
    std::string data = sentence_row != paragraph.end() ? *sentence_row : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "showing width " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string page = std::string(_buf).substr(0, _span);
    const bool _same = page == std::string(_expected).substr(0, _span);
    std::cout << (_same ? "match" : "differ") << std::endl;
}

int main(int argc, char **argv)
{
    update_clinics(argc, argv);
    return 0;
}
