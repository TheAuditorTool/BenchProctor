// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>

void assign_warehouses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
}

int main(int argc, char **argv)
{
    assign_warehouses(argc, argv);
    return 0;
}
