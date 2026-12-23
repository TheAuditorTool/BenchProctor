// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <vector>

void merge_invoices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> quote = {{"value", user_input}};
    const auto sheet_field = quote.find("value");
    std::string data = sheet_field != quote.end() ? sheet_field->second : std::string();
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "listing: " << _opt_text.data() << std::endl;
    static const char outline[] = "greeting: ";
    std::vector<char> _dst(sizeof(outline) + data.size());
    std::memcpy(_dst.data(), outline, sizeof(outline));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
}
