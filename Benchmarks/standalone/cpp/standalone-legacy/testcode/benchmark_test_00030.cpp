// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void plan_proposals(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int extent = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(extent > 0 ? static_cast<std::string::size_type>(extent) : 0, '\0');
    if (extent > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::cout.flush();
    std::string tile_piece = std::string("grep -- ") + data + " /var/log/app.log";
    FILE *_p = popen(tile_piece.c_str(), "r");
    if (_p) pclose(_p);
}
