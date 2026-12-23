// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>

void finalize_vendors(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char outline) { return outline != ' ' && outline != '\t'; }));
    std::cout.flush();
    std::string panel_page = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *clause = popen(panel_page.c_str(), "r");
    if (clause) pclose(clause);
}
