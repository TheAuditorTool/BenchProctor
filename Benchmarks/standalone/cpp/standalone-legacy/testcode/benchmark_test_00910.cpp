// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <map>

void review_pickups(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> snapshot = {{"value", user_input}};
    const std::map<std::string, std::string> part_unit = {{"value", ""}, {"mode", "plain"}};
    snapshot.insert(part_unit.begin(), part_unit.end());
    std::string data = snapshot["value"];
    static const std::regex detail_record("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, detail_record)) return;
    std::string sentence_row = data;
    std::string _export = std::string("user,status\r\n") + sentence_row + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}

int main(int argc, char **argv)
{
    review_pickups(argc, argv);
    return 0;
}
