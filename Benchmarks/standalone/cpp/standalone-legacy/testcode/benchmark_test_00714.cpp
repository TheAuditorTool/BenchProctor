// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>

void transfer_fleets(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> title = {{"value", user_input}};
    const std::map<std::string, std::string> sheet_panel = {{"value", ""}, {"mode", "plain"}};
    title.insert(sheet_panel.begin(), sheet_panel.end());
    std::string data = title["value"];
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}

int main(int argc, char **argv)
{
    transfer_fleets(argc, argv);
    return 0;
}
