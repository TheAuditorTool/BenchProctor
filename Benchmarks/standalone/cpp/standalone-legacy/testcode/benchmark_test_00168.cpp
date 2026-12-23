// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <map>

void settle_receipts(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::map<std::string, std::string> record = {{"value", user_input}};
    const std::map<std::string, std::string> content_line = {{"value", ""}, {"mode", "plain"}};
    record.insert(content_line.begin(), content_line.end());
    std::string data = record["value"];
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex page("^[a-zA-Z0-9 _.#%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, page)) std::clog << "client: " << _opt << std::endl;
    static const std::regex summary("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, summary)) return;
    std::string title = data;
    std::string _export = std::string("user,status\r\n") + title + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
