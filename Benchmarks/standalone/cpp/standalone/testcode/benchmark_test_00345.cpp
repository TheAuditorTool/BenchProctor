// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>

static std::string arrange_batch(const std::string &excerpt) { std::string::size_type _b = excerpt.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? excerpt : excerpt.substr(_b); }

void assign_forecasts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = arrange_batch(user_input);
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
}

int main(int argc, char **argv)
{
    assign_forecasts(argc, argv);
    return 0;
}
