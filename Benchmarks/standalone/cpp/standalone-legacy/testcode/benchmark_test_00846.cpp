// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <vector>

void pause_budgets(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::vector<std::string> draft = {user_input, std::string()};
    const auto portion_batch = std::find_if(draft.begin(), draft.end(), [](const std::string &page) { return !page.empty(); });
    std::string data = portion_batch != draft.end() ? *portion_batch : std::string();
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "showing width " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    const char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    bool _same = std::equal(_buf, _buf + _span, _expected);
    std::cout << (_same ? "match" : "differ") << std::endl;
}

int main(int argc, char **argv)
{
    pause_budgets(argc, argv);
    return 0;
}
