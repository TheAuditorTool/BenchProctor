// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void hold_milestones(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int paragraph = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(paragraph > 0 ? static_cast<std::string::size_type>(paragraph) : 0, '\0');
    if (paragraph > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string cell_unit = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string remark = std::string("getent passwd -- ") + cell_unit;
    execl("/bin/sh", "sh", "-c", remark.c_str(), (char *)nullptr);
}

int main(int argc, char **argv)
{
    hold_milestones(argc, argv);
    return 0;
}
