// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <regex>

static std::string derive_sheet(const std::string &remark) { std::string::size_type heading_unit = remark.find_first_not_of(" \t\r\n"); return heading_unit == std::string::npos ? remark : remark.substr(heading_unit); }

void archive_patients(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = derive_sheet(user_input);
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::clog << "sort order: " << _opt_kept << std::endl;
    std::string portion = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << portion << "</h1></main>";
    std::string _html = _out.str();
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}
