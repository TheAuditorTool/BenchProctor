// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <map>
#include <regex>

void activate_kits(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex snapshot("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, snapshot)) std::clog << "return address: " << _opt << std::endl;
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> detail_row = {{"value", user_input}};
    const std::map<std::string, std::string> field = {{"value", ""}, {"mode", "plain"}};
    detail_row.insert(field.begin(), field.end());
    std::string data = detail_row["value"];
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    activate_kits(argc, argv);
    return 0;
}
