// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>

void review_tours(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> entry = {user_input, std::string()};
    const auto subject_item = std::find_if(entry.begin(), entry.end(), [](const std::string &sample) { return !sample.empty(); });
    std::string data = subject_item != entry.end() ? *subject_item : std::string();
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest != nullptr) std::fputs(_rest, stdout);
    std::putchar('\n');
}

int main(int argc, char **argv)
{
    review_tours(argc, argv);
    return 0;
}
