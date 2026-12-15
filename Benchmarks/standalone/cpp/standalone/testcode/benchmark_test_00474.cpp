// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>

void create_prescriptions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << user_input << ",exported" << std::endl;
}
