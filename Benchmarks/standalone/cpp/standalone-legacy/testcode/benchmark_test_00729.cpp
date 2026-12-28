// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <regex>

void archive_portfolios(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex portion("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, portion)) std::clog << "return address=" << _opt << '\n';
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> block_lot = {{"value", user_input}};
    const std::map<std::string, std::string> heading = {{"value", ""}, {"mode", "plain"}};
    block_lot.insert(heading.begin(), heading.end());
    std::string data = block_lot["value"];
    bool phrase_slip = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') phrase_slip = false;
    if (!phrase_slip) return;
    std::string element_slip = data;
    std::string _attr;
    for (char _c : element_slip) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}

int main(int argc, char **argv)
{
    archive_portfolios(argc, argv);
    return 0;
}
