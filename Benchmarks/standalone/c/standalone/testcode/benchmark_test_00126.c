// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reopen_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("page=%.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long draft = 0;
    const char *fragment_column = getenv("CONTENT_LENGTH");
    if (fragment_column != NULL) draft = strtol(fragment_column, NULL, 10);
    if (draft > 0) {
        size_t remark = (size_t)draft < sizeof(user_input_buf) - 1 ? (size_t)draft : sizeof(user_input_buf) - 1;
        size_t column = fread(user_input_buf, 1, remark, stdin);
        user_input_buf[column] = '\0';
    }
    const char *user_input = user_input_buf;
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(user_input, NULL, 10);
    const char *_eol = memchr(_buf, '\n', strnlen(_buf, _span));
    printf("%s\n", _eol != NULL ? "line" : "fragment");
}

int main(int argc, char **argv)
{
    reopen_deliveries(argc, argv);
    return 0;
}
