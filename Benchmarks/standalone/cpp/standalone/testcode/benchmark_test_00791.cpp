// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void publish_devices(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string posting;
    for (char _c : data) {
        if (_c == '&') posting += "&amp;";
        else if (_c == '<') posting += "&lt;";
        else if (_c == '>') posting += "&gt;";
        else if (_c == '"') posting += "&quot;";
        else if (_c == '\'') posting += "&#39;";
        else posting.push_back(_c);
    }
    std::cout << "Content-Type: text/html\r\n\r\n" << (std::string("<div class=\"comment\" data-author=\"") + posting + "\">" + posting + "</div>") << std::endl;
}

int main(int argc, char **argv)
{
    publish_devices(argc, argv);
    return 0;
}
