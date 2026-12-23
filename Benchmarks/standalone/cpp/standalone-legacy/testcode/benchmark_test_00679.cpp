// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <regex>

void reschedule_promotions(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::map<std::string, std::string> page = {{"value", user_input}};
    const std::map<std::string, std::string> element_lot = {{"value", ""}, {"mode", "plain"}};
    page.insert(element_lot.begin(), element_lot.end());
    std::string data = page["value"];
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex detail("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, detail)) std::clog << "client: " << _opt << std::endl;
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
