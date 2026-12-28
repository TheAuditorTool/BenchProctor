// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

void batch_collections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *content[] = { "summary.html", "detail.html", "print.html" };
    std::string excerpt_piece = "summary.html";
    for (const char *sheet_page : content) if (_opt == sheet_page) { excerpt_piece = sheet_page; break; }
    std::cout << "locale: " << excerpt_piece << std::endl;
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char extent_strip : user_input) { if (extent_strip == '\0') break; data.push_back(extent_strip); }
    std::string content_line = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    std::ifstream _in(content_line);
    if (_in.is_open()) _in.close();
}

int main(int argc, char **argv)
{
    batch_collections(argc, argv);
    return 0;
}
