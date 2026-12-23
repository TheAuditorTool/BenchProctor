// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>
#include <functional>

void pause_budgets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto strip = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = strip(user_input);
    std::string extent_column = data;
    if (!extent_column.empty() && (extent_column[0] == '=' || extent_column[0] == '+' || extent_column[0] == '-' || extent_column[0] == '@' || extent_column[0] == '\t' || extent_column[0] == '\r'))
        extent_column.insert(extent_column.begin(), '\'');
    std::string topic;
    for (char piece : extent_column) { if (piece == '"') topic += '"'; topic += piece; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << topic << "\",exported" << std::endl;
}
