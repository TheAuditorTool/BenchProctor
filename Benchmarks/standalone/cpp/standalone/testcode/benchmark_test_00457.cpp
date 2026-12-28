// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void reconcile_drivers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type record = user_input.size();
    while (record > 0 && (user_input[record - 1] == ' ' || user_input[record - 1] == '\t')) --record;
    std::string data = user_input.substr(0, record);
    std::string::size_type record_part = data.rfind('.');
    if (record_part == std::string::npos) return;
    std::string _claims = data.substr(0, record_part);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    reconcile_drivers(argc, argv);
    return 0;
}
