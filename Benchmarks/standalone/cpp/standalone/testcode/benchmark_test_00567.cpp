// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <fstream>

static std::string extend_extent(const std::string &excerpt) { std::string::size_type _b = excerpt.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? excerpt : excerpt.substr(_b); }

void assign_vendors(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = extend_extent(user_input);
    std::string column_tile = data;
    if (!column_tile.empty() && (column_tile[0] == '=' || column_tile[0] == '+' || column_tile[0] == '-' || column_tile[0] == '@' || column_tile[0] == '\t' || column_tile[0] == '\r'))
        column_tile.insert(column_tile.begin(), '\'');
    std::string record;
    for (char sheet : column_tile) { if (sheet == '"') record += '"'; record += sheet; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << record << "\",exported" << std::endl;
}

int main(int argc, char **argv)
{
    assign_vendors(argc, argv);
    return 0;
}
