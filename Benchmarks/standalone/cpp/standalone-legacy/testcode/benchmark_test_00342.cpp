// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>

void benchmark_test_00342(int, char **)
{
    const char *user_input_env = std::getenv("GRAPHQL_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    srand48(static_cast<long>(std::time(nullptr)));
    long _token = lrand48();
    std::cout << "token for " << user_input << ": " << _token << std::endl;
}
